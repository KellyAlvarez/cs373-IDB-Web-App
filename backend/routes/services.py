from flask import Blueprint, jsonify, request
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError


from config import Config
from db import init_db, get_session, get_engine, remove_session
import requests
from models import HealthService
import json


services_bp = Blueprint("services", __name__)


# @services.get("/test")
# def services():
#     return "hello!"


# list all health services with selected attributes
@services_bp.get("/")
def list_health_services():
    session = get_session()
    try:
        rows = session.query(HealthService).all()
        data = [
            {
                "id": hs.id,
                "facility_name": hs.facility_name,
                "street_address": hs.street_address,
                "zip_code": hs.zip_code,
                "hours": hs.hours,
                "website": hs.website,
                "phone_number": hs.phone_number,
            }
            for hs in rows
        ]
        return jsonify(data)
    except SQLAlchemyError as e:
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()

# get one health service instance by id
@services_bp.get("/<int:id>")
def get_service_by_id(id):
    session = get_session()
    try:
        service = session.get(HealthService, id)
        if not service:
            return jsonify({"error": "Service not found"}), 404

        data = {
            "id": service.id,
            "facility_name": service.facility_name,
            "street_address": service.street_address,
            "zip_code": service.zip_code,
            "hours": service.hours,
            "website": service.website,
            "phone_number": service.phone_number,
        }
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()


# scrape data from API
@services_bp.route("/sync", methods=["GET", "POST"])
def sync_health_services():
    # if is is called as a GET request, display a  message
    if request.method == "GET":
        return jsonify({
            "message": "make a POST request to this endpoint to import data. :-)"
        }), 200


    # fetch and import the data
    url = "https://data.austintexas.gov/resource/6v78-dj3u.json"
    response = requests.get(url)


    if response.status_code != 200:
        return jsonify({"error": "Failed to fetch data"}), 502


    data = response.json()
    session = get_session()


    try:
        imported_count = 0
        updated_count = 0
        for item in data:
            facility_name = item.get("facility_name")
            street_address = item.get("street_address") 
            zip_code = item.get("zip_code")
            hours = item.get("hours")
            website = item.get("website")
            phone_number = item.get("phone_number")

            # check if this facility already exists
            existing = session.query(HealthService).filter_by(
                facility_name=facility_name
            ).first()

            if existing:
                # update exsisting health service
                existing.street_address = street_address
                existing.zip_code = zip_code or "No zip available"
                existing.hours = hours or "No hours available"
                existing.website = website or "No website available"
                existing.phone_number = phone_number or "No phone number available"
                updated_count += 1
            else:
                # create new health service
                hs = HealthService(
                    facility_name=facility_name,
                    street_address=street_address,
                    zip_code=zip_code or "No zip available",
                    hours=hours or "No hours available",
                    website=website or "No website available",
                    phone_number=phone_number or "No phone number available",
                )
                session.add(hs)
                imported_count += 1


        session.commit()
        return jsonify({"message": f"Imported {imported_count} new services, updated {updated_count} existing services. yayy!"}), 201


    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500

