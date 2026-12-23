from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from datetime import datetime
from app.database import Base


class CounselingRecord(Base):
    __tablename__ = "counseling_records"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    counselor_name = Column(String(150), nullable=False)
    appointment_datetime = Column(DateTime, nullable=True)
    outcome = Column(String(100), default="scheduled")
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
