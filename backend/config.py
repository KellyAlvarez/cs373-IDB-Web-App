# backend/config.py
import os

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:root@localhost:3306/appdb"
    )
    SQLALCHEMY_ECHO = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}

    # Restrict this in prod to "https://myhealthmatters.me"
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")

    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")

    GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "AIzaSyAC-YDovcmfmt3ZyZ2A2NtsFwcmTZVEfgg")