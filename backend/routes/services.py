from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError
from sqlalchemy import or_, case
from config import Config
from db import init_db, get_session, get_engine, remove_session
import requests
from models import HealthService, Clinic, Pharmacy
import json
from closest_functions import find_closest_entities


services_bp = Blueprint("services", __name__)

app = current_app


# @services.get("/test")
# def services():
#     return "hello!"


# list all health services with selected attributes
@services_bp.get("/", strict_slashes=False)
def list_health_services():
    session = get_session()
    try:
        # read query params (defaults: page=1, page_size=20)
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))


        zip_code = request.args.get("zip")

        sort_by_name = request.args.get("sort_by_name")

        has_hours = request.args.get("has_hours")

        has_phone = request.args.get("has_phone")

        has_website = request.args.get("has_website")

        # query with pagination
        query = session.query(HealthService)

        # filtering
        if zip_code:
            query = query.filter(HealthService.zip_code.ilike(f"%{zip_code}%"))

        if has_phone: 
            query = query.filter(HealthService.phone_number.isnot(None), HealthService.phone_number != "No phone number listed")

        if has_website: 
            query = query.filter(HealthService.website.isnot(None), HealthService.website != "No website available")

        if has_hours: 
            query = query.filter(HealthService.hours != "No hours listed")

         # sorting
        if sort_by_name:
            if sort_by_name == "asc":
                query = query.order_by(HealthService.facility_name.asc())
            elif sort_by_name == "desc":
                query = query.order_by(HealthService.facility_name.desc())   
        

        total = query.count()
        num_pages = 0 
        if total%page_size == 0:
            num_pages = total // page_size
        else:
            num_pages = total // page_size + 1
        rows = query.offset((page - 1) * page_size).limit(page_size).all()
        data = [
            {
                "id": hs.id,
                "name": hs.facility_name,
                "street_address": hs.street_address,
                "zip_code": hs.zip_code,
                "hours": hs.hours,
                "website": hs.website,
                "phone_number": hs.phone_number,
            }
            for hs in rows
        ]
        return jsonify({
            "page": page,
            "page_size": page_size,
            "total": total,
            "health_services": data,
            "num_pages": num_pages
        })
    except SQLAlchemyError as e:
        return jsonify({"error": str(e)}), 500
    
@services_bp.get("/search_services")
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


        relevance_service = case(
            (
                HealthService.facility_name.ilike(phrase), 3  # full phrase match
            ),
            (
                or_(*[HealthService.facility_name.ilike(f"%{w}%") for w in words]), 2  # all words individually
            ),
            else_=1  # partial/single match
        )

        search_services = session.query(HealthService)\
            .filter(
                or_(
                    HealthService.facility_name.ilike(phrase),
                    *[HealthService.facility_name.ilike(f"%{w}%") for w in words],
                    HealthService.street_address.ilike(phrase),
                    *[HealthService.street_address.ilike(f"%{w}%") for w in words],
                    HealthService.zip_code.ilike(phrase),
                    *[HealthService.zip_code.ilike(f"%{w}%") for w in words]
                )
            ).order_by(relevance_service.desc())
        

        total = search_services.count()
        num_pages = 0 
        if total%page_size == 0:
            num_pages = total // page_size
        else:
            num_pages = total // page_size + 1
        rows = search_services.offset((page - 1) * page_size).limit(page_size).all()

        service_data = [
            {
                "id": hs.id,
                "name": hs.facility_name,
                "street_address": hs.street_address,
                "zip_code": hs.zip_code,
                "hours": hs.hours,
                "website": hs.website,
                "phone_number": hs.phone_number,
            }
            for hs in rows
        ]

        return jsonify({
            "page": page,
            "page_size": page_size,
            "total": total,
            "services": service_data,
            "num_pages": num_pages
        })


    except SQLAlchemyError as e:
        session.rollback()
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








@services_bp.get("/<int:service_id>/closest_pharmacies")
def get_top_pharmacies(service_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    service = session.query(HealthService).filter(HealthService.id == service_id).first()
    if service is None:
        return jsonify({"error": "service not found"}), 404

    try:
        closest_ids = find_closest_entities(app, service, session, Pharmacy, "street_address", "closest_pharmacies", "pharmacy_address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying pharmacies: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    closest_ids_with_name = dict()
    
    for id in closest_ids:
        pharmacy = session.get(Pharmacy, id)
        if not pharmacy:
            return jsonify({"error": "Clinic not found"}), 404
        closest_ids_with_name[pharmacy.pharmacy_name] = id


    return jsonify({"service_id": service.id, "closest_pharmacies": closest_ids_with_name})


@services_bp.get("/<int:service_id>/closest_clinics")
def get_top_clinics(service_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    service = session.query(HealthService).filter(HealthService.id == service_id).first()
    if service is None:
        return jsonify({"error": "service not found"}), 404

    try:
        closest_ids = find_closest_entities(app, service, session, Clinic, "street_address", "closest_clinics", "address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    

    closest_ids_with_name = dict()
    
    for id in closest_ids:
        clinic = session.get(Clinic, id)
        if not clinic:
            return jsonify({"error": "Clinic not found"}), 404
        closest_ids_with_name[clinic.name] = id

    return jsonify({"service_id": service.id, "closest_clinics": closest_ids_with_name})
    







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
            # make sure any dict values are converted to JSON strings!!
            # this fixed TypeError: dict can not be used as parameter
            clean_item = {}
            for key, val in item.items():
                if isinstance(val, dict):
                    clean_item[key] = json.dumps(val)
                else:
                    clean_item[key] = val


            if isinstance(clean_item.get("street_address"), dict):  # just in case double nested
                clean_item["street_address"] = json.dumps(clean_item["street_address"])


            # check for existing service
            existing = session.query(HealthService).filter_by(
                facility_name=clean_item.get("facility_name"),
            ).first()
            if existing:
                continue


            if existing:
                # update existing record
                existing.street_address = clean_item.get("street_address") or "No address available"
                existing.zip_code = clean_item.get("zip_code") or "No ZIP listed"
                existing.hours = clean_item.get("hours") or "No hours listed"
                existing.website = clean_item.get("website") or "No website available"
                existing.phone_number = clean_item.get("phone_number") or "No phone number listed"
                updated_count += 1
            else:
                # create new record
                hs = HealthService(
                    facility_name=clean_item.get("facility_name"),
                    street_address=clean_item.get("street_address") or "No address available",
                    zip_code=clean_item.get("zip_code") or "No ZIP listed",
                    hours=clean_item.get("hours") or "No hours listed",
                    website=clean_item.get("website") or "No website available",
                    phone_number=clean_item.get("phone_number") or "No phone number listed",
                )
                session.add(hs)
                imported_count += 1


        session.commit()
        return jsonify({"message": f"Imported {imported_count} new services, updated {updated_count} existing services. yayy!"}), 201


    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
    




