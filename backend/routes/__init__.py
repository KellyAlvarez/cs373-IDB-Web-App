from flask import Blueprint
from .clinics import clinics_bp
from .services import services
from .pharmacies import pharmacies

def temp(app):
    app.register_blueprint(clinics_bp, url_prefix = "/clinic")
    app.register_blueprint(services, url_prefix = "/services")
    # app.register_blueprint(pharmacies, url_prefix = "/pharmacies")