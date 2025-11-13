from flask import Blueprint, jsonify, request, current_app
from flask_cors import CORS
from sqlalchemy.exc import OperationalError, SQLAlchemyError
from sqlalchemy import or_, case
from config import Config
from db import init_db, get_session, get_engine, remove_session
import requests
from models import Pharmacy, Clinic, HealthService
import json
import os
from closest_functions import find_closest_entities


pharmacies_bp = Blueprint("pharmacy", __name__)
app = current_app

# @pharmacies_bp.get("/test")
# def pharmacy():
#     return "hello!"

# # list all pharmacies with selected attributes
# @pharmacies_bp.get("/")
# def list_pharmacies():
#     session = get_session()
#     try:
#         rows = session.query(Pharmacy).all()
#         data = [
#             {
#                 "id": p.id,
#                 "pharmacy_name": p.pharmacy_name,
#                 "pharmacy_address": p.pharmacy_address,
#                 "pharmacy_zip": p.pharmacy_zip,
#                 "pharmacy_phone_number": p.pharmacy_phone_number,
#                 "pharmacy_county": p.pharmacy_county,
#                 "pharmacy_delivers": p.pharmacy_delivers,
#                 "pharmacy_medicaid": p.pharmacy_medicaid,
#             }
#             for p in rows
#         ]
#         return jsonify(data)
#     except SQLAlchemyError as e:
#         return jsonify({"error": str(e)}), 500

# list all pharmacies with selected attributes with Pagination
@pharmacies_bp.get("/", strict_slashes=False)
def list_pharmacies():
    session = get_session()
    try:
        # read query params (defaults: page=1, page_size=20)
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        zip_code = request.args.get("zip")
        county = request.args.get("county") # county is a 3-digit number
        delivers = request.args.get("delivers")
        medicaid = request.args.get("medicaid")
        sort_by_name = request.args.get("sort_by_name")

        # query with pagination
        query = session.query(Pharmacy)

        # sorting
        if sort_by_name:
            if sort_by_name == "asc":
                query = query.order_by(Pharmacy.pharmacy_name.asc())
            elif sort_by_name == "desc":
                query = query.order_by(Pharmacy.pharmacy_name.desc())

        # filtering
        if zip_code:
            query = query.filter(Pharmacy.pharmacy_zip.ilike(f"%{zip_code}%"))
        if county:
            query = query.filter(Pharmacy.pharmacy_county.ilike(f"%{county}%"))
        if delivers:
            query = query.filter(Pharmacy.pharmacy_delivers.ilike(f"%{delivers}%"))
        if medicaid:
            query = query.filter(Pharmacy.pharmacy_medicaid.ilike(f"%{medicaid}%"))

        total = query.count()
        num_pages = 0 
        if total%page_size == 0:
            num_pages = total // page_size
        else:
            num_pages = total // page_size + 1
        rows = query.offset((page - 1) * page_size).limit(page_size).all()

        data = [
            {
                "id": p.id,
                "name": p.pharmacy_name,
                "pharmacy_address": p.pharmacy_address,
                "pharmacy_zip": p.pharmacy_zip,
                "pharmacy_phone_number": p.pharmacy_phone_number,
                "pharmacy_county": p.pharmacy_county,
                "pharmacy_delivers": p.pharmacy_delivers,
                "pharmacy_medicaid": p.pharmacy_medicaid,
            }
            for p in rows
        ]

        return jsonify({
            "page": page,
            "page_size": page_size,
            "total": total,
            "pharmacies": data,
            "num_pages": num_pages
        })
    except SQLAlchemyError as e:
        return jsonify({"error": str(e)}), 500
    

@pharmacies_bp.get("/search_pharmacies")
def search_all():
    session = get_session()

    try:
        search_input = request.args.get("search_input")
        if not search_input:
            return jsonify({"error": "Please provide a search term"}), 400
        

        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        words = search_input.strip().split()
        phrase = f"%{search_input.strip()}%"

        relevance_pharmacy = case(
            (
                Pharmacy.pharmacy_name.ilike(phrase), 3
            ),
            (
                or_(*[Pharmacy.pharmacy_name.ilike(f"%{w}%") for w in words]), 2
            ),
            else_=1
        )

        search_pharmacies = session.query(Pharmacy)\
            .filter(
                or_(
                    Pharmacy.pharmacy_name.ilike(phrase),
                    *[Pharmacy.pharmacy_name.ilike(f"%{w}%") for w in words],
                    Pharmacy.pharmacy_address.ilike(phrase),
                    *[Pharmacy.pharmacy_address.ilike(f"%{w}%") for w in words],
                    Pharmacy.pharmacy_zip.ilike(phrase),
                    *[Pharmacy.pharmacy_zip.ilike(f"%{w}%") for w in words],
                    Pharmacy.pharmacy_delivers.ilike(phrase),
                    *[Pharmacy.pharmacy_delivers.ilike(f"%{w}%") for w in words],
                    Pharmacy.pharmacy_medicaid.ilike(phrase),
                    *[Pharmacy.pharmacy_medicaid.ilike(f"%{w}%") for w in words]
                )
            ).order_by(relevance_pharmacy.desc())
        
        total = search_pharmacies.count()
        num_pages = 0 
        if total%page_size == 0:
            num_pages = total // page_size
        else:
            num_pages = total // page_size + 1
        rows = search_pharmacies.offset((page - 1) * page_size).limit(page_size).all()


        pharmacy_data = [
            {
                "id": p.id,
                "name": p.pharmacy_name,
                "pharmacy_address": p.pharmacy_address,
                "pharmacy_zip": p.pharmacy_zip,
                "pharmacy_phone_number": p.pharmacy_phone_number,
                "pharmacy_county": p.pharmacy_county,
                "pharmacy_delivers": p.pharmacy_delivers,
                "pharmacy_medicaid": p.pharmacy_medicaid,
            }
            for p in rows
        ]

        return jsonify({
            "page": page,
            "page_size": page_size,
            "total": total,
            "pharmacies": pharmacy_data,
            "num_pages": num_pages
        })

    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()

    
# get pharmacy by id
@pharmacies_bp.get("/<int:pharmacy_id>")
def get_pharmacy_by_id(pharmacy_id):
    try:
        session = get_session()
        pharmacy = session.query(Pharmacy).filter_by(id=pharmacy_id).first()
    except SQLAlchemyError as exc:
        return jsonify({"error": f"database error: {str(exc)}"}), 503
    
    if pharmacy is None:
        return jsonify({"error": "Pharmacy not found"}), 404
    
    return jsonify({
        "id": pharmacy.id,
        "pharmacy_name": pharmacy.pharmacy_name,
        "pharmacy_address": pharmacy.pharmacy_address,
        "pharmacy_zip": pharmacy.pharmacy_zip,
        "pharmacy_phone_number": pharmacy.pharmacy_phone_number,
        "pharmacy_county": pharmacy.pharmacy_county,
        "pharmacy_delivers": pharmacy.pharmacy_delivers,
        "pharmacy_medicaid": pharmacy.pharmacy_medicaid,
    }), 200


@pharmacies_bp.get("/<int:pharmacy_id>/closest_clinics")
def get_top_clinics(pharmacy_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    pharmacy = session.query(Pharmacy).filter(Pharmacy.id == pharmacy_id).first()
    if pharmacy is None:
        return jsonify({"error": "pharmacy not found"}), 404

    try:
        closest_ids = find_closest_entities(app, pharmacy, session, Clinic, "pharmacy_address", "closest_clinics", "address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying clinics: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    closest_ids_with_name = dict()
    
    for id in closest_ids:
        clinic = session.get(Clinic, id)
        if not clinic:
            return jsonify({"error": "Clinic not found"}), 404
        closest_ids_with_name[clinic.name] = id


    return jsonify({"pharmacy_id": pharmacy.id, "closest_clinics": closest_ids_with_name})



@pharmacies_bp.get("/<int:pharmacy_id>/closest_services")
def get_top_services(pharmacy_id):
    try:
        session = get_session()
    except RuntimeError:
        return jsonify({"error": "database unavailable"}), 503

    pharmacy = session.query(Pharmacy).filter(Pharmacy.id == pharmacy_id).first()
    if pharmacy is None:
        return jsonify({"error": "pharmacy not found"}), 404

    try:
        closest_ids = find_closest_entities(app, pharmacy, session, HealthService, "pharmacy_address", "closest_services", "street_address")
    except SQLAlchemyError as exc:
        app.logger.error("Error querying services: %s", exc)
        return jsonify({"error": "database unavailable"}), 503
    
    closest_ids_with_name = dict()
    
    for id in closest_ids:
        service = session.get(HealthService, id)
        if not service:
            return jsonify({"error": "Clinic not found"}), 404
        closest_ids_with_name[service.facility_name] = id

    return jsonify({"pharmacy_id": pharmacy.id, "closest_services": closest_ids_with_name})





# scrape data from API
@pharmacies_bp.route("/sync", methods=["GET", "POST"])
def sync_pharmacies():
    # if is is called as a GET request, display a  message
    if request.method == "GET":
        return jsonify({
            "message": "make a POST request to this endpoint to import data. :-)"
        }), 200


    # fetch and import the data
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(BASE_DIR, "data", "pharmacy_austin_region.json")

    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except FileNotFoundError:
        return jsonify({"error": f"File not found: {file_path}"}), 404
    except json.JSONDecodeError:
        return jsonify({"error": "Failed to decode JSON"}), 400

    session = get_session()
   
    # # Build a set of unique keys present in the JSON (use name as your key for now)
    # json_keys = set()
    # for item in data[:200]:
    #     key = item.get("Pharmacy_name")
    #     if key:
    #         json_keys.add(key)

    try:
        imported_count = 0
        updated_count = 0
        for item in data:
            pharmacy_name = item.get("Pharmacy_name")
            pharmacy_address = item.get("Pharmacy_Address")
            pharmacy_zip = item.get("Pharmacy_Zip")
            pharmacy_phone_number = str(item.get("Pharmacy_Phone_Number"))
            pharmacy_county = item.get("Pharmacy_County")
            pharmacy_delivers = item.get("Pharmacy_Delivers")
            pharmacy_medicaid = item.get("Pharmacy_medicaid")

            # check if this pharmacy already exists
            existing = session.query(Pharmacy).filter_by(
                pharmacy_name=pharmacy_name
            ).first()

            if existing:
                # update existing pharmacy
                existing.pharmacy_address = pharmacy_address
                existing.pharmacy_zip = pharmacy_zip
                existing.pharmacy_phone_number = pharmacy_phone_number
                existing.pharmacy_county = pharmacy_county
                existing.pharmacy_delivers = pharmacy_delivers
                existing.pharmacy_medicaid = pharmacy_medicaid
                updated_count += 1
                
            else:
                # create new pharmacy
                p = Pharmacy(
                    pharmacy_name=pharmacy_name,
                    pharmacy_address=pharmacy_address,
                    pharmacy_zip=pharmacy_zip,
                    pharmacy_phone_number=pharmacy_phone_number,
                    pharmacy_county=pharmacy_county,
                    pharmacy_delivers=pharmacy_delivers,
                    pharmacy_medicaid=pharmacy_medicaid
                )
                session.add(p)
                imported_count += 1

        # # Delete any DB rows not present in JSON (by the same unique key)
        # session.query(Pharmacy).filter(~Pharmacy.pharmacy_name.in_(json_keys)).delete(synchronize_session=False)

        session.commit()
        return jsonify({"message": f"Imported {imported_count} new pharmacies, updated {updated_count} existing pharmacies. yayy!"}), 201


    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500