from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import Integer, String, DateTime, func, JSON # import JSON here so it can be used both for MySQL and SQLite
# from sqlalchemy.dialects.mysql import JSON

class Base(DeclarativeBase):
    pass

class Clinic(Base):
    __tablename__ = "clinics"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    address: Mapped[str] = mapped_column(String(200), nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    address: Mapped[str] = mapped_column(String(200), nullable=False)
    city: Mapped[str] = mapped_column(String(80))
    state: Mapped[str] = mapped_column(String(2))
    zip: Mapped[str] = mapped_column(String(10))
    license_type: Mapped[str] = mapped_column(String(10))
    closest_pharmacies = mapped_column(JSON)
    closest_services = mapped_column(JSON)
    created_at: Mapped["DateTime"] = mapped_column(DateTime(timezone=True), server_default=func.now())

class HealthService(Base):
    __tablename__ = "health_services"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    facility_name: Mapped[str] = mapped_column(String(200))
    street_address: Mapped[dict] = mapped_column(JSON)
    # street_address: Mapped[str] = mapped_column(String(255))
    zip_code: Mapped[str] = mapped_column(String(20))
    hours: Mapped[str] = mapped_column(String(450))
    website: Mapped[str] = mapped_column(String(255))
    phone_number: Mapped[str] = mapped_column(String(50))
    closest_clinics = mapped_column(JSON) 
    closest_pharmacies = mapped_column(JSON) 

class Pharmacy(Base):
    __tablename__ = "pharmacies"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    pharmacy_name: Mapped[str] = mapped_column(String(200))
    pharmacy_address: Mapped[str] = mapped_column(String(255))
    pharmacy_zip: Mapped[str] = mapped_column(String(20))
    pharmacy_phone_number: Mapped[str] = mapped_column(String(50))
    pharmacy_county: Mapped[str] = mapped_column(String(100))
    pharmacy_delivers: Mapped[str] = mapped_column(String(10))  
    pharmacy_medicaid: Mapped[str] = mapped_column(String(10))
    closest_clinics = mapped_column(JSON) 
    closest_services = mapped_column(JSON) 