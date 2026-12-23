from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User, Role
from app.routes.auth import get_current_user

router = APIRouter()


@router.get("/dashboard")
def admin_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return {
        "message": "Welcome to the SMARTCHILD admin dashboard",
        "users_count": db.query(User).count(),
        "roles_count": db.query(Role).count(),
    }
