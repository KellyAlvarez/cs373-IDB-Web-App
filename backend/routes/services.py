from flask import Blueprint, jsonify, request
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, services

services = Blueprint("services", __name__)

@services.get("/test")
def services():
    return "hello!"

# # dummy endpoints
# @services.get("/api/v1/services")
# def services():
#     try:
#         session = get_session()
#     except RuntimeError:
#         return jsonify({"error": "database unavailable"}), 503

#     try:
#         rows = session.query(services).order_by(services.id.desc()).all()
#     except SQLAlchemyError as exc:
#         app.logger.error("Error querying services: %s", exc)
#         return jsonify({"error": "database unavailable"}), 503

#     return jsonify([
#         {"id": c.id, "name": c.name, "city": c.city, "state": c.state}
#         for c in rows
#     ])

# @services.post("/api/v1/services")
# def add_services():
#     data = request.get_json(force=True)
#     try:
#         session = get_session()
#     except RuntimeError:
#         return jsonify({"error": "database unavailable"}), 503

#     services = services(
#         name=data["name"],
#         city=data.get("city"),
#         state=data.get("state"),
#     )

#     try:
#         session.add(services)
#         session.commit()
#     except SQLAlchemyError as exc:
#         session.rollback()
#         app.logger.error("Error saving services: %s", exc)
#         return jsonify({"error": "database unavailable"}), 503

#     return {"id": services.id}, 201