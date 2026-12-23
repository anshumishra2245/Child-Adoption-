from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from pathlib import Path
import shutil

from app.database import get_db
from app.models.document import DocumentRecord
from app.routes.auth import get_current_user
from app.models.user import User
from app.config import settings

router = APIRouter()


@router.post("/upload")
def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file selected")

    storage_dir = Path(settings.UPLOAD_DIR)
    storage_dir.mkdir(parents=True, exist_ok=True)
    safe_name = f"{current_user.id}_{file.filename}"
    target_path = storage_dir / safe_name

    with target_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    record = DocumentRecord(
        user_id=current_user.id,
        file_name=safe_name,
        original_name=file.filename,
        file_path=str(target_path),
        mime_type=file.content_type or "application/octet-stream",
        category="general",
        file_size=target_path.stat().st_size,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return {"message": "Document uploaded successfully", "file_id": record.id, "path": record.file_path}
