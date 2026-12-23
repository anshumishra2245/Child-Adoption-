from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.counseling import CounselingRecord
from app.models.user import User
from app.routes.auth import get_current_user

router = APIRouter()


@router.get("/")
def list_counseling_sessions(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.name not in {"officer", "admin", "welfare"}:
        raise HTTPException(status_code=403, detail="Forbidden")
    return db.query(CounselingRecord).all()
