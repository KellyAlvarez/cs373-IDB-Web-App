from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic, Pharmacy, HealthService




def find_closest_pharmacy(app, session, zipcode):
    try:
        top_3_pharmacies = (
            session.query(Pharmacy)
            .filter(Pharmacy.pharmacy_zip == zipcode)
            .limit(3)
            .all()
        )
    except SQLAlchemyError as exc:
        app.logger.error("Error querying pharmacies: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    if not top_3_pharmacies:
        app.logger.error("No pharmacies found") 
        return jsonify({"error": "no pharmacies found"}), 404

    # Convert objects to dicts for JSON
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
            for p in top_3_pharmacies
    ]

    return jsonify(data)


def find_closest_services(app, session, zipcode):
    try:
        top_3_services = (
            session.query(HealthService)
            .filter(HealthService.zip_code == zipcode)
            .limit(3)
            .all()
        )
    except SQLAlchemyError as exc:
        app.logger.error("Error querying services: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    if not top_3_services:
        app.logger.error("No services found") 
        return jsonify({"error": "no services found"}), 404

    # Convert objects to dicts for JSON
    result = [
        {
            "id": hs.id,
            "facility_name": hs.facility_name,
            "street_address": hs.street_address,
            "zip_code": hs.zip_code,
            "hours": hs.hours,
            "website": hs.website,
            "phone_number": hs.phone_number,
        }
        for hs in top_3_services
    ]

    return jsonify(result)


def find_closest_clinics(app, session, zipcode):
    try:
        top_3_clinics = (
            session.query(Clinic)
            .filter(Clinic.zip == zipcode)
            .limit(3)
            .all()
        )
    except SQLAlchemyError as exc:
        app.logger.error("Error querying services: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    if not top_3_clinics:
        app.logger.error("No clinics found") 
        return jsonify({"error": "no clinics found"}), 404

    # Convert objects to dicts for JSON
    data = [
        {
            "clinic_id": c.id,
            "clinic_name": c.name,
            "clinic_city": c.city,
            "clinic_state": c.state,
            "clinic_zip": c.zip,
            "clinic_license_type": c.license_type,
        }
        for c in top_3_clinics
    ]

    return jsonify(data)
