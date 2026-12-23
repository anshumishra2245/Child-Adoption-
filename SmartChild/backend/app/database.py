from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.config import settings

engine = create_engine(settings.DATABASE_URL, connect_args={"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def create_db_and_tables() -> None:
    from app.models import user, application, document, welfare, counseling, audit
    Base.metadata.create_all(bind=engine)
    seed_roles()


def seed_roles() -> None:
    from app.models.user import Role
    db = SessionLocal()
    try:
        defaults = [
            ("admin", "System administrator"),
            ("officer", "Adoption officer"),
            ("welfare", "Welfare monitor"),
            ("applicant", "Adoption applicant"),
        ]
        for name, description in defaults:
            existing = db.query(Role).filter(Role.name == name).first()
            if not existing:
                db.add(Role(name=name, description=description))
        db.commit()
    finally:
        db.close()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
