import os
import pytest


from api import create_app
from models import Base, Clinic, Pharmacy, HealthService
from db import get_engine, get_session, remove_session


# Point the app at an in-memory SQLite DB for fast, isolated tests
# Include these if we want to test outside Docker
os.environ.setdefault("DATABASE_URL", "sqlite+pysqlite:///:memory:")
os.environ.setdefault("CORS_ORIGINS", "http://localhost:5173")
os.environ.setdefault("SECRET_KEY", "testkey")



@pytest.fixture(scope="session")
def app():
    app = create_app()
    # Create schema on the test engine
    engine = get_engine()
    Base.metadata.create_all(bind=engine)
    return app

@pytest.fixture(autouse=True)
def _db_clean(app):
    """Clean tables between tests."""
    # Make sure we start each test with empty tables
    engine = get_engine()
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield
    # Remove any active scoped session at test end
    try:
        remove_session()
    except Exception:
        pass

@pytest.fixture()
def client(app):
    return app.test_client()

@pytest.fixture()
def seed_data():
    """Insert a few rows for each model."""
    s = get_session()

    # Pharmacies
    p1 = Pharmacy(
        name="Alpha Pharmacy",
        pharmacy_address="10 Main St",
        pharmacy_zip="73301",
        pharmacy_phone_number="5121111111",
        pharmacy_county="Austin",
        pharmacy_delivers="Yes",
        pharmacy_medicaid="Yes",
    )
    p2 = Pharmacy(
        name="Beta Pharmacy",
        pharmacy_address="20 Main St",
        pharmacy_zip="73302",
        pharmacy_phone_number="5122222222",
        pharmacy_county="Travis",
        pharmacy_delivers="No",
        pharmacy_medicaid="Yes",
    )

    # Services
    hs1 = HealthService(
        name="Wellness Center",
        street_address={"street": "101 Health Rd"},
        zip_code="78701",
        hours="Mon-Fri 9-5",
        website="https://wellness.test",
        phone_number="5125550000",
    )

    # Clinics
    c1 = Clinic(
        name="East Clinic", 
        clinic_city="Austin", 
        clinic_state="TX",
        clinic_zip="78705",
        clinic_license_type="Private",
        )

    s.add_all([p1, p2, hs1, c1])
    s.commit()

    return {
        "pharmacies": [p1, p2],
        "services": [hs1],
        "clinics": [c1],
    }