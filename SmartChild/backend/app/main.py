from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import create_db_and_tables
from app.routes.auth import router as auth_router
from app.routes.applications import router as applications_router
from app.routes.documents import router as documents_router
from app.routes.ai import router as ai_router
from app.routes.admin import router as admin_router
from app.routes.welfare import router as welfare_router
from app.routes.counseling import router as counseling_router

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="AI-Assisted Child Adoption Management and Child Welfare Monitoring System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

create_db_and_tables()

app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(applications_router, prefix="/api/applications", tags=["Applications"])
app.include_router(documents_router, prefix="/api/documents", tags=["Documents"])
app.include_router(ai_router, prefix="/api/ai", tags=["AI"])
app.include_router(admin_router, prefix="/api/admin", tags=["Admin"])
app.include_router(welfare_router, prefix="/api/welfare", tags=["Welfare"])
app.include_router(counseling_router, prefix="/api/counseling", tags=["Counseling"])

@app.get("/health")
def health_check():
    return {"status": "ok", "app": settings.APP_NAME}
