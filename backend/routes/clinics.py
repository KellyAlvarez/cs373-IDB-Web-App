from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError
from sqlalchemy import or_, case
from config import Config
from db import init_db, get_session, get_engine, remove_session
from models import Base, Clinic, Pharmacy, HealthService
from scraping_script import scrap_clinic_data
from closest_functions import find_closest_entities

from scraping_script import scrap_clinic_data


clinics_bp = Blueprint("clinics", __name__)

app = current_app

@clinics_bp.get("/", strict_slashes=False)
def list_clinics():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        # read query params (defaults: page=1, page_size=20)
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        zip_code = request.args.get("zip")
        city = request.args.get("city")
        license_type = request.args.get("license_type")
        state = request.args.get("state")

        sort_by_name = request.args.get("sort_by_name")

        # query with pagination
        query = session.query(Clinic)

        # sorting
        if sort_by_name:
            if sort_by_name == "asc":
                query = query.order_by(Clinic.name.asc())
            elif sort_by_name == "desc":
                query = query.order_by(Clinic.name.desc())

        # filtering
        if zip_code:
            query = query.filter(Clinic.zip.ilike(f"%{zip_code}%"))
        if city:
            query = query.filter(Clinic.city.ilike(f"%{city}%"))
        if license_type:
            query = query.filter(Clinic.license_type.ilike(f"%{license_type}%"))
        if state:
            query = query.filter(Clinic.state.ilike(f"%{state}%"))
            
        total = query.count()
        rows = query.offset((page - 1) * page_size).limit(page_size).all()
        num_pages = 0
        if total%page_size == 0:
            num_pages = total // page_size
        else:
            num_pages = total // page_size + 1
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
            "clinics": data,
            "num_pages": num_pages
        })
    except SQLAlchemyError as e:
        return jsonify({"error": str(e)}), 500
    
@clinics_bp.get("/search_clinics")
def search_all():
    session = get_session()

    try:
        search_input = request.args.get("search_input")
        if not search_input:
            return jsonify({"error": "Please provide a search term"}), 400

        words = search_input.strip().split()
        phrase = f"%{search_input.strip()}%"

        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        relevance_clinic = case(
            (Clinic.name.ilike(phrase), 3),
            (or_(*[Clinic.name.ilike(f"%{w}%") for w in words]), 2),
            else_=1
        )

        # Build the base query
        base_query = session.query(Clinic).filter(
            or_(
                Clinic.name.ilike(phrase),
                *[Clinic.name.ilike(f"%{w}%") for w in words],
                Clinic.address.ilike(phrase),
                *[Clinic.address.ilike(f"%{w}%") for w in words],
                Clinic.city.ilike(phrase),
                *[Clinic.city.ilike(f"%{w}%") for w in words],
                Clinic.state.ilike(phrase),
                *[Clinic.state.ilike(f"%{w}%") for w in words],
                Clinic.zip.ilike(phrase),
                *[Clinic.zip.ilike(f"%{w}%") for w in words],
                Clinic.license_type.ilike(phrase),
                *[Clinic.license_type.ilike(f"%{w}%") for w in words],
            )
        )

        # Count total before limiting
        total = base_query.count()

        # Apply ordering, offset, and limit
        rows = (
            base_query
            .order_by(relevance_clinic.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
            .all()
        )

        num_pages = (total + page_size - 1) // page_size  # cleaner integer ceiling

        clinic_data = [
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
            "num_pages": num_pages,
            "clinics": clinic_data
        })

    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()




@clinics_bp.get("/<int:clinic_id>")
def get_clinic_with_id(clinic_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    try:
        c = session.query(Clinic).filter(Clinic.id == clinic_id).first()
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    if c is None:
        app.logger.error("Clinic not found") 
        return jsonify({"error": "clinic not found"}), 404
    else:
        return jsonify({
                "id": c.id,
                "name": c.name,
                "address": c.address,
                "clinic_city": c.city,
                "clinic_state": c.state,
                "clinic_zip": c.zip,
                "clinic_license_type": c.license_type,
            }), 200
    
@clinics_bp.get("/<int:clinic_id>/closest_pharmacies")
def get_top_pharmacies(clinic_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    clinic = session.query(Clinic).filter(Clinic.id == clinic_id).first()
    if clinic is None:
        return jsonify({"error": "clinic not found"}), 404
    

    try:
        closest_ids = find_closest_entities(app, clinic, session, Pharmacy, "address", "closest_pharmacies", "pharmacy_address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying pharmacies: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    closest_ids_with_name = dict()
    
    for id in closest_ids:
        service = session.get(Pharmacy, id)
        if not service:
            return jsonify({"error": "Service not found"}), 404
        closest_ids_with_name[service.pharmacy_name] = id

    return jsonify({"clinic_id": clinic.id, "closest_pharmacies": closest_ids_with_name})



@clinics_bp.get("/<int:clinic_id>/closest_services")
def get_top_services(clinic_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    clinic = session.query(Clinic).filter(Clinic.id == clinic_id).first()
    if clinic is None:
        return jsonify({"error": "clinic not found"}), 404

    try:
        closest_ids = find_closest_entities(app, clinic, session, HealthService, "address", "closest_services", "street_address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying services: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    closest_ids_with_name = dict()
    
    for id in closest_ids:
        service = session.get(HealthService, id)
        if not service:
            return jsonify({"error": "Service not found"}), 404
        closest_ids_with_name[service.facility_name] = id
    

    return jsonify({"clinic_id": clinic.id, "closest_services": closest_ids_with_name})
    



@clinics_bp.post("/sync")
def sync():
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    scrap_clinic_data(session) 
    return jsonify({"message" : "yayy!"}), 201










