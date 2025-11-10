from flask import Blueprint, jsonify, request
from sqlalchemy import or_, case
from sqlalchemy.exc import SQLAlchemyError
from db import get_session, remove_session
from models import HealthService, Clinic, Pharmacy

search_bp = Blueprint("search", __name__)

@search_bp.get("/search")
def search_all():
    session = get_session()

    try:
        search_input = request.args.get("search_by")
        if not search_input:
            return jsonify({"error": "Please provide a search term"}), 400

        words = search_input.strip().split()
        phrase = f"%{search_input.strip()}%"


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
            ).order_by(relevance_service.desc()).all()


        relevance_clinic = case(
            (
                Clinic.name.ilike(phrase), 3
            ),
            (
                or_(*[Clinic.name.ilike(f"%{w}%") for w in words]), 2
            ),
            else_=1
        )

        search_clinics = session.query(Clinic)\
            .filter(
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
                    *[Clinic.license_type.ilike(f"%{w}%") for w in words]
                )
            ).order_by(relevance_clinic.desc()).all()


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
            ).order_by(relevance_pharmacy.desc()).all()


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
            for hs in search_services
        ]

        clinic_data = [
            {
                "id": c.id,
                "name": c.name,
                "clinic_city": c.city,
                "clinic_state": c.state,
                "clinic_zip": c.zip,
                "clinic_license_type": c.license_type,
            }
            for c in search_clinics
        ]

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
            for p in search_pharmacies
        ]

        return jsonify({
            "query": search_input,
            "services": service_data,
            "clinics": clinic_data,
            "pharmacies": pharmacy_data
        })

    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()
