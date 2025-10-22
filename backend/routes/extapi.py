from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError
import urllib.parse

from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic, Pharmacy, HealthService


extapi_bp = Blueprint("extapi", __name__)

app = current_app

GOOGLE_MAPS_API_KEY = Config.GOOGLE_MAPS_API_KEY

@extapi_bp.get("/maps")
def get_maps():
    address = request.args.get("address")
    if not address:
        return jsonify({"error": "Address is required"}), 400
    
    encoded_address = urllib.parse.quote(address)
    src = f"https://www.google.com/maps/embed/v1/place?key={GOOGLE_MAPS_API_KEY}&q={encoded_address}&zoom=15"
    return jsonify({"src": src})


@extapi_bp.get("/street")
def get_street():
    address = request.args.get("address")
    if not address:
        return jsonify({"error": "Address is required"}), 400
    
    encoded_address = urllib.parse.quote(address)
    src = f"https://maps.googleapis.com/maps/api/streetview?size=600x400&location={encoded_address}&key={GOOGLE_MAPS_API_KEY}"
    return jsonify({"src": src})