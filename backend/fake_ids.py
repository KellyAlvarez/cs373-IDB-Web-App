import mysql.connector
from mysql.connector import errorcode
import json
import random

DB_CONFIG = {
    "host": "db",          # or 'mysql' depending on your docker-compose service name
    "user": "appuser",
    "password": "apppass",
    "database": "appdb"
}

# ID ranges
CLINIC_IDS = list(range(1, 70))       # 1–148
PHARMACY_IDS = list(range(1, 201))     # 1–200
SERVICE_IDS = list(range(1, 31))       # 1–30


def add_ids():
    try:
        cnx = mysql.connector.connect(**DB_CONFIG)
        cursor = cnx.cursor(dictionary=True)

        # ---- Fill Clinics ----
        print("Updating clinics...")
        cursor.execute("SELECT id FROM clinics")
        clinics = cursor.fetchall()
        for clinic in clinics:
            closest_pharmacies = random.sample(PHARMACY_IDS, 3)
            closest_services = random.sample(SERVICE_IDS, 3)
            cursor.execute(
                """
                UPDATE clinics
                SET closest_pharmacies = %s, closest_services = %s
                WHERE id = %s
                """,
                (json.dumps(closest_pharmacies), json.dumps(closest_services), clinic['id'])
            )

        # ---- Fill Pharmacies ----
        print("Updating pharmacies...")
        cursor.execute("SELECT id FROM pharmacies")
        pharmacies = cursor.fetchall()
        for pharmacy in pharmacies:
            closest_clinics = random.sample(CLINIC_IDS, 3)
            closest_services = random.sample(SERVICE_IDS, 3)
            cursor.execute(
                """
                UPDATE pharmacies
                SET closest_clinics = %s, closest_services = %s
                WHERE id = %s
                """,
                (json.dumps(closest_clinics), json.dumps(closest_services), pharmacy['id'])
            )

        # ---- Fill Health Services ----
        print("Updating health services...")
        cursor.execute("SELECT id FROM health_services")
        services = cursor.fetchall()
        for service in services:
            closest_clinics = random.sample(CLINIC_IDS, 3)
            closest_pharmacies = random.sample(PHARMACY_IDS, 3)
            cursor.execute(
                """
                UPDATE health_services
                SET closest_clinics = %s, closest_pharmacies = %s
                WHERE id = %s
                """,
                (json.dumps(closest_clinics), json.dumps(closest_pharmacies), service['id'])
            )

        cnx.commit()
        print("✅ All closest_* fields updated successfully!")

    except mysql.connector.Error as err:
        if err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
            print("❌ Invalid MySQL username or password")
        elif err.errno == errorcode.ER_BAD_DB_ERROR:
            print("❌ Database does not exist")
        else:
            print(f"❌ MySQL Error: {err}")

    finally:
        if 'cursor' in locals():
            cursor.close()
        if 'cnx' in locals():
            cnx.close()


if __name__ == "__main__":
    add_ids()
