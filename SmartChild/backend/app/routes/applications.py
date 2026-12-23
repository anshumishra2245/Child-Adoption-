from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.application import Application
from app.models.user import User
from app.routes.auth import get_current_user
from app.schemas.application import ApplicationCreate, ApplicationUpdate

router = APIRouter()


@router.get("/")
def list_applications(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.name not in {"applicant", "officer", "admin"}:
        raise HTTPException(status_code=403, detail="Forbidden")
    return db.query(Application).all()


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_application(application: ApplicationCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.id != application.applicant_id and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="You can only create your own application")

    app_record = Application(
        applicant_id=application.applicant_id,
        application_number=application.application_number or f"APP-{application.applicant_id}-{application.applicant_id * 1000}",
        status=application.status or "draft",
        priority=application.priority or "normal",
        notes=application.notes,
    )
    db.add(app_record)
    db.commit()
    db.refresh(app_record)
    return app_record


@router.get("/{application_id}")
def get_application(application_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    record = db.query(Application).filter(Application.id == application_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Application not found")
    if current_user.role.name != "admin" and current_user.id != record.applicant_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    return record


@router.put("/{application_id}")
def update_application(application_id: int, updates: ApplicationUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    record = db.query(Application).filter(Application.id == application_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Application not found")
    if current_user.role.name != "admin" and current_user.id != record.applicant_id:
        raise HTTPException(status_code=403, detail="Forbidden")

    for field, value in updates.model_dump(exclude_unset=True).items():
        setattr(record, field, value)
    db.commit()
    return record
