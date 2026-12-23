from pydantic import BaseModel, Field
from typing import Optional


class ApplicationCreate(BaseModel):
    applicant_id: int
    application_number: Optional[str] = None
    status: Optional[str] = "draft"
    priority: Optional[str] = "normal"
    notes: Optional[str] = None


class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
    notes: Optional[str] = None
