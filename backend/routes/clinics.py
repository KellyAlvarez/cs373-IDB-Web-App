from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic

clinics_bp = Blueprint("clinics", __name__)

app = current_app

@clinics_bp.get("/clinics")
def list_clinics():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        rows = session.query(Clinic).all()
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503

    return jsonify([
        {"id": c.id, "name": c.name, "city": c.city, "state": c.state}
        for c in rows
    ])

@clinics_bp.get("/clinics/<int:clinic_id>")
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
        return jsonify(
        {"id": clinic.id, "name": clinic.name, "city": clinic.city, "state": clinic.state}
        )



