from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from datetime import datetime
from app.database import Base


class WelfareCase(Base):
    __tablename__ = "welfare_cases"

    id = Column(Integer, primary_key=True, index=True)
    internal_child_ref = Column(String(80), nullable=False, unique=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=True)
    follow_up_status = Column(String(80), default="scheduled")
    next_followup_date = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class WelfareFollowup(Base):
    __tablename__ = "welfare_followups"

    id = Column(Integer, primary_key=True, index=True)
    case_id = Column(Integer, ForeignKey("welfare_cases.id"), nullable=False)
    note = Column(Text, nullable=False)
    followup_status = Column(String(80), default="pending")
    reminder_status = Column(String(80), default="pending")
    followup_date = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
