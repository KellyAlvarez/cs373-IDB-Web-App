from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

_engine = None
_Session = None

def init_db(database_url: str):
    global _engine, _Session
    _engine = create_engine(database_url, pool_pre_ping=True, future=True)
    _Session = scoped_session(sessionmaker(bind=_engine, autoflush=False, autocommit=False, future=True))
    return _engine, _Session

def get_session():
    return _Session()

def get_engine():
    return _engine