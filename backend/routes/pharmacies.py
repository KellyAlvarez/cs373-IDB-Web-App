from flask import Blueprint, jsonify, request
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
import requests
from models import Pharmacy
import json
import os

pharmacies_bp = Blueprint("pharmacy", __name__)

# @pharmacies_bp.get("/test")
# def pharmacy():
#     return "hello!"

# list all pharmacies with selected attributes
@pharmacies_bp.get("/")
def list_pharmacies():
    session = get_session()
    try:
        rows = session.query(Pharmacy).all()
        data = [
            {
                "id": p.id,
                "pharmacy_name": p.pharmacy_name,
                "pharmacy_address": p.pharmacy_address,
                "pharmacy_zip": p.pharmacy_zip,
                "pharmacy_phone_number": p.pharmacy_phone_number,
                "pharmacy_county": p.pharmacy_county,
                "pharmacy_delivers": p.pharmacy_delivers,
                "pharmacy_medicaid": p.pharmacy_medicaid,
            }
            for p in rows
        ]
        return jsonify(data)
    except SQLAlchemyError as e:
        return jsonify({"error": str(e)}), 500

# scrape data from API
@pharmacies_bp.route("/sync", methods=["GET", "POST"])
def sync_pharmacies():
    # if is is called as a GET request, display a  message
    if request.method == "GET":
        return jsonify({
            "message": "make a POST request to this endpoint to import data. :-)"
        }), 200


    # fetch and import the data
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(BASE_DIR, "data", "pharmacies.json")

    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except FileNotFoundError:
        return jsonify({"error": f"File not found: {file_path}"}), 404
    except json.JSONDecodeError:
        return jsonify({"error": "Failed to decode JSON"}), 400

    session = get_session()
   

    try:
        imported_count = 0
        updated_count = 0
        for item in data:
            pharmacy_name = item.get("Pharmacy_name")
            pharmacy_address = item.get("Pharmacy_Address")
            pharmacy_zip = item.get("Pharmacy_Zip")
            pharmacy_phone_number = str(item.get("Pharmacy_Phone_Number"))
            pharmacy_county = item.get("Pharmacy_County")
            pharmacy_delivers = item.get("Pharmacy_Delivers")
            pharmacy_medicaid = item.get("Pharmacy_medicaid")

            # check if this pharmacy already exists
            existing = session.query(Pharmacy).filter_by(
                pharmacy_name=pharmacy_name
            ).first()

            if existing:
                # update existing pharmacy
                existing.pharmacy_address = pharmacy_address
                existing.pharmacy_zip = pharmacy_zip
                existing.pharmacy_phone_number = pharmacy_phone_number
                existing.pharmacy_county = pharmacy_county
                existing.pharmacy_delivers = pharmacy_delivers
                existing.pharmacy_medicaid = pharmacy_medicaid
                updated_count += 1
                
            else:
                # create new pharmacy
                p = Pharmacy(
                    pharmacy_name=pharmacy_name,
                    pharmacy_address=pharmacy_address,
                    pharmacy_zip=pharmacy_zip,
                    pharmacy_phone_number=pharmacy_phone_number,
                    pharmacy_county=pharmacy_county,
                    pharmacy_delivers=pharmacy_delivers,
                    pharmacy_medicaid=pharmacy_medicaid
                )
                session.add(p)
                imported_count += 1

        session.commit()
        return jsonify({"message": f"Imported {imported_count} new pharmacies, updated {updated_count} existing pharmacies. yayy!"}), 201


    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
