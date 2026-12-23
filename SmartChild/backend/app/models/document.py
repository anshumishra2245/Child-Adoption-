from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Float
from datetime import datetime
from app.database import Base


class DocumentRecord(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=True)
    file_name = Column(String(255), nullable=False)
    original_name = Column(String(255), nullable=False)
    file_path = Column(String(500), nullable=False)
    mime_type = Column(String(80), nullable=True)
    category = Column(String(100), nullable=False)
    status = Column(String(50), default="uploaded")
    file_size = Column(Float, default=0.0)
    uploaded_at = Column(DateTime, default=datetime.utcnow)


class DocumentExtraction(Base):
    __tablename__ = "document_extractions"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False, unique=True)
    raw_text = Column(Text, nullable=True)
    processed_text = Column(Text, nullable=True)
    confidence = Column(Float, default=0.0)
    extracted_at = Column(DateTime, default=datetime.utcnow)


class DocumentClassification(Base):
    __tablename__ = "document_classifications"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False, unique=True)
    predicted_type = Column(String(100), nullable=False)
    confidence = Column(Float, default=0.0)
    model_name = Column(String(100), nullable=False)
    accuracy = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)


class MismatchCheck(Base):
    __tablename__ = "mismatch_checks"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    field_name = Column(String(100), nullable=False)
    expected_value = Column(String(200), nullable=True)
    extracted_value = Column(String(200), nullable=True)
    similarity = Column(Float, default=0.0)
    status = Column(String(50), default="warning")
    reason = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
