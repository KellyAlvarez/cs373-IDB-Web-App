from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic

clinics = Blueprint("clinics", __name__)

app = current_app

@clinics.get("/test")
def clinic():
    return "hello!"

# dummy endpoints
@clinics.get("/list_clinics")
def list_clinics():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        rows = session.query(Clinic).order_by(Clinic.id.desc()).all()
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503

    return jsonify([
        {"id": c.id, "name": c.name, "city": c.city, "state": c.state}
        for c in rows
    ])

@clinics.post("/create_clinic")
def add_clinic():
    data = request.get_json(force=True)
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    clinic = Clinic(
        name=data["name"],
        city=data.get("city"),
        state=data.get("state"),
    )

    try:
        session.add(clinic)
        session.commit()
    except SQLAlchemyError as exc:
        session.rollback()
        app.logger.error("Error saving clinic: %s", exc)
        return jsonify({"error": "database unavailable"}), 503

    return {"id": clinic.id}, 201