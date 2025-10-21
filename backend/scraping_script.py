import requests
# import mysql.connector
# from mysql.connector import errorcode
from models import Clinic

# --- CONFIGURATION ---
API_URL = "https://data.austintexas.gov/resource/87b4-3p9b.json"
TABLE_NAME = ""

DB_CONFIG = {
    "host": "db",          # use 'mysql' if the container name in docker-compose is 'mysql'
    "user": "appuser",
    "password": "apppass",
    "database": "appdb"
}

def fetch_data():
    print("Fetching data from API...")
    response = requests.get(API_URL)
    response.raise_for_status()
    return response.json()

import json

def normalize_value(v):
    if isinstance(v, (dict, list)):
        return json.dumps(v)
    return v

def insert_data(session, data):
    if not data:
        print("No data to insert.")
        return


    columns = ["name", "address_1", "city", "state", "zip", "license_type"]
    actual_columns = ["name", "address", "city", "state", "zip", "license_type"]
    placeholders = ", ".join(["%s"] * len(columns))
    col_names = ", ".join([f"`{c}`" for c in actual_columns])

    for item in data:

        clinic = Clinic(
            name=item.get("name"),
            address=item.get("address_1"),
            city=item.get("city"),
            state=item.get("state"),
            zip=item.get("zip"),
            license_type=item.get("license_type")
        )
        session.add(clinic)
    
    session.commit() 
            



# --- MAIN EXECUTION ---
def scrap_clinic_data(session):
    data = fetch_data()
    if not data:
        print("No data returned from API.")
        return

        # cnx = mysql.connector.connect(**DB_CONFIG)
        # cursor = cnx.cursor()

        # print(data[0])

    print(f"Inserting {len(data)} rows...")
    insert_data(session, data)

        # cnx.commit()
    print("✅ Data successfully inserted!")

    # except mysql.connector.Error as err:
    #     if err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
    #         print("Error: Invalid MySQL username or password")
    #     elif err.errno == errorcode.ER_BAD_DB_ERROR:
    #         print("Error: Database does not exist")
    #     else:
    #         print(err)
    # finally:
    #     if 'cursor' in locals():
    #         cursor.close()
    #     if 'cnx' in locals():
    #         cnx.close()

# if __name__ == "__main__":
#     scrap_clinic_data()
