from flask import Blueprint, jsonify, request
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base

pharmacies_bp = Blueprint("pharmacy", __name__)

@pharmacies_bp.get("/test")
def pharmacy():
    return "hello!"

# # dummy endpoints
# @pharmacy.get("/api/v1/pharmacy")
# def list_pharmacy():
#     try:
#         session = get_session()
#     except RuntimeError:
#         return jsonify({"error": "database unavailable"}), 503

#     try:
#         rows = session.query(pharmacy).order_by(pharmacy.id.desc()).all()
#     except SQLAlchemyError as exc:
#         app.logger.error("Error querying pharmacy: %s", exc)
#         return jsonify({"error": "database unavailable"}), 503

#     return jsonify([
#         {"id": c.id, "name": c.name, "city": c.city, "state": c.state}
#         for c in rows
#     ])

# @pharmacy.post("/api/v1/pharmacy")
# def add_pharmacy():
#     data = request.get_json(force=True)
#     try:
#         session = get_session()
#     except RuntimeError:
#         return jsonify({"error": "database unavailable"}), 503

#     pharmacy = pharmacy(
#         name=data["name"],
#         city=data.get("city"),
#         state=data.get("state"),
#     )

#     try:
#         session.add(pharmacy)
#         session.commit()
#     except SQLAlchemyError as exc:
#         session.rollback()
#         app.logger.error("Error saving pharmacy: %s", exc)
#         return jsonify({"error": "database unavailable"}), 503

#     return {"id": pharmacy.id}, 201