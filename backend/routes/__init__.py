from flask import Blueprint
from .clinics import clinics_bp
from .services import services_bp
from .pharmacies import pharmacies_bp
from .extapi import extapi_bp
from .search import search_bp 

def temp(app):
    app.register_blueprint(clinics_bp, url_prefix = "/api/clinics")
    app.register_blueprint(services_bp, url_prefix = "/api/services")
    app.register_blueprint(pharmacies_bp, url_prefix = "/api/pharmacies")
    app.register_blueprint(extapi_bp, url_prefix = "/api/extapi")
    app.register_blueprint(search_bp, url_prefix = "/api/search_api")