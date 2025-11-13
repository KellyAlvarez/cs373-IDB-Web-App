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

        # Pagination params
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("page_size", 20))

        words = search_input.strip().split()
        phrase = f"%{search_input.strip()}%"

        # Health Services Query
        relevance_service = case(
            (HealthService.facility_name.ilike(phrase), 3),
            (or_(*[HealthService.facility_name.ilike(f"%{w}%") for w in words]), 2),
            else_=1
        )

        services_query = session.query(HealthService)\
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

        # Clinics Query
        relevance_clinic = case(
            (Clinic.name.ilike(phrase), 3),
            (or_(*[Clinic.name.ilike(f"%{w}%") for w in words]), 2),
            else_=1
        )

        clinics_query = session.query(Clinic)\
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
            ).order_by(relevance_clinic.desc())

        # Pharmacies Query
        relevance_pharmacy = case(
            (Pharmacy.pharmacy_name.ilike(phrase), 3),
            (or_(*[Pharmacy.pharmacy_name.ilike(f"%{w}%") for w in words]), 2),
            else_=1
        )

        pharmacies_query = session.query(Pharmacy)\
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

        services_total = services_query.count()
        clinics_total = clinics_query.count()
        pharmacies_total = pharmacies_query.count()
        total = services_total + clinics_total + pharmacies_total

        num_pages = (total + page_size - 1) // page_size  # Ceiling division

        offset = (page - 1) * page_size
        remaining = page_size

        service_data = []
        clinic_data = []
        pharmacy_data = []

        if offset < services_total:
            services_for_page = services_query.offset(offset).limit(remaining).all()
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
                for hs in services_for_page
            ]
            remaining -= len(service_data)
            offset = 0
        else:
            offset -= services_total

        if remaining > 0 and offset < clinics_total:
            clinics_for_page = clinics_query.offset(offset).limit(remaining).all()
            clinic_data = [
                {
                    "id": c.id,
                    "name": c.name,
                    "clinic_city": c.city,
                    "clinic_state": c.state,
                    "clinic_zip": c.zip,
                    "clinic_license_type": c.license_type,
                }
                for c in clinics_for_page
            ]
            remaining -= len(clinic_data)
            offset = 0
        elif remaining > 0:
            offset -= clinics_total

        if remaining > 0 and offset < pharmacies_total:
            pharmacies_for_page = pharmacies_query.offset(offset).limit(remaining).all()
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
                for p in pharmacies_for_page.offset(offset).limit(remaining).all()
            ]

        return jsonify({
            "query": search_input,
            "page": page,
            "page_size": page_size,
            "total": total,
            "num_pages": num_pages,
            "services": service_data,
            "clinics": clinic_data,
            "pharmacies": pharmacy_data
        })

    except SQLAlchemyError as e:
        session.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        remove_session()
