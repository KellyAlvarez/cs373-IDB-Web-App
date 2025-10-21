from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic

from scraping_script import scrap_clinic_data


clinics_bp = Blueprint("clinics", __name__)

app = current_app

@clinics_bp.get("/")
def list_clinics():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        # read query params (defaults: page=1, page_size=20)
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        # query with pagination
        query = session.query(Clinic)
        total = query.count()
        rows = query.offset((page - 1) * page_size).limit(page_size).all()

        data = [
            {
                "id": c.id,
                "name": c.name,
                "clinic_city": c.city,
                "clinic_state": c.state,
                "clinic_zip": c.zip,
                "clinic_license_type": c.license_type,
            }
            for c in rows
        ]

        return jsonify({
            "page": page,
            "page_size": page_size,
            "total": total,
            "clinics": data
        })
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503


@clinics_bp.get("/<int:clinic_id>")
def get_clinic_with_id(clinic_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        clinic = session.query(Clinic).filter(Clinic.id == clinic_id).first()
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    if clinic is None:
        app.logger.error("Clinic not found") 
        return jsonify({"error": "clinic not found"}), 404
    else:
        return jsonify({
                "id": clinic.id,
                "address": clinic.address,
                "name": clinic.name,
                "clinic_city": clinic.city,
                "clinic_state": clinic.state,
                "clinic_zip": clinic.zip,
                "clinic_license_type": clinic.license_type,
            })
    

@clinics_bp.post("/sync")
def sync():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503
    
    
    scrap_clinic_data(session) 
    return jsonify({"message" : "yayy!"}), 201




