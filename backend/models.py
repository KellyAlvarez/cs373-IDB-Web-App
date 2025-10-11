from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import Integer, String, DateTime, func
from sqlalchemy.dialects.mysql import JSON

class Base(DeclarativeBase):
    pass

class Clinic(Base):
    __tablename__ = "clinics"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    city: Mapped[str] = mapped_column(String(80))
    state: Mapped[str] = mapped_column(String(2))
    created_at: Mapped["DateTime"] = mapped_column(DateTime(timezone=True), server_default=func.now())

class HealthService(Base):
    __tablename__ = "health_services"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    facility_name: Mapped[str] = mapped_column(String(200))
    street_address: Mapped[dict] = mapped_column(JSON)
    zip_code: Mapped[str] = mapped_column(String(20))
    hours: Mapped[str] = mapped_column(String(450))
    website: Mapped[str] = mapped_column(String(255))
    phone_number: Mapped[str] = mapped_column(String(50))

