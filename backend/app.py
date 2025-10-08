from flask import Flask, jsonify, request
from flask_cors import CORS
from config import Config
from db import init_db, get_session, get_engine
from models import Base, Clinic

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # DB
    engine, _Session = init_db(app.config["SQLALCHEMY_DATABASE_URI"])
    # Create tables on startup
    Base.metadata.create_all(bind=engine)

    # CORS
    CORS(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})

    @app.get("/health")
    def health():
        return {"status": "ok"}, 200

    # dummy endpoints
    @app.get("/api/v1/clinics")
    def list_clinics():
        s = get_session()
        rows = s.query(Clinic).order_by(Clinic.id.desc()).all()
        return jsonify([{"id": c.id, "name": c.name, "city": c.city, "state": c.state} for c in rows])

    @app.post("/api/v1/clinics")
    def add_clinic():
        data = request.get_json(force=True)
        s = get_session()
        c = Clinic(name=data["name"], city=data.get("city"), state=data.get("state"))
        s.add(c)
        s.commit()
        return {"id": c.id}, 201

    return app

app = create_app()
