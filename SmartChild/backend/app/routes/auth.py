from datetime import datetime, timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.user import User, Role
from app.schemas.auth import UserRegister, UserLogin, TokenResponse, UserOut

router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email.lower()).first()


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)], db: Session = Depends(get_db)) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = get_user_by_email(db, email)
    if user is None:
        raise credentials_exception
    return user


def require_roles(*allowed_roles: str):
    def dependency(user: User = Depends(get_current_user)):
        if user.role.name not in allowed_roles:
            raise HTTPException(status_code=403, detail="Forbidden")
        return user
    return dependency


@router.post("/register", response_model=TokenResponse)
def register(user: UserRegister, db: Session = Depends(get_db)):
    existing = get_user_by_email(db, user.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    requested_role = (user.role_name or "applicant").lower()
    role = db.query(Role).filter(Role.name == requested_role).first()
    if not role:
        role = Role(name="applicant", description="Child adoption applicant")
        db.add(role)
        db.commit()
        db.refresh(role)

    new_user = User(
        full_name=user.full_name,
        email=user.email.lower(),
        password_hash=get_password_hash(user.password),
        phone=user.phone,
        role_id=role.id,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token({"sub": new_user.email, "role": role.name})
    return TokenResponse(
        access_token=token,
        user_id=new_user.id,
        role=role.name,
        email=new_user.email,
    )


@router.post("/seed-demo-admin")
def seed_demo_admin(db: Session = Depends(get_db)):
    admin_role = db.query(Role).filter(Role.name == "admin").first()
    if not admin_role:
        admin_role = Role(name="admin", description="System administrator")
        db.add(admin_role)
        db.commit()
        db.refresh(admin_role)

    existing = get_user_by_email(db, "admin@smartchild.in")
    if not existing:
        admin_user = User(
            full_name="System Administrator",
            email="admin@smartchild.in",
            password_hash=get_password_hash("admin123"),
            phone="9999999999",
            role_id=admin_role.id,
        )
        db.add(admin_user)
        db.commit()
        db.refresh(admin_user)

    return {"message": "Demo admin account ready", "email": "admin@smartchild.in", "password": "admin123"}


@router.post("/seed-demo-user")
def seed_demo_user(db: Session = Depends(get_db)):
    applicant_role = db.query(Role).filter(Role.name == "applicant").first()
    if not applicant_role:
        applicant_role = Role(name="applicant", description="Child adoption applicant")
        db.add(applicant_role)
        db.commit()
        db.refresh(applicant_role)

    existing = get_user_by_email(db, "demo.user@gmail.com")
    if not existing:
        demo_user = User(
            full_name="Demo Applicant",
            email="demo.user@gmail.com",
            password_hash=get_password_hash("user123"),
            phone="9876543210",
            role_id=applicant_role.id,
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)

    return {"message": "Demo user account ready", "email": "demo.user@gmail.com", "password": "user123"}


@router.post("/login", response_model=TokenResponse)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = get_user_by_email(db, form_data.username)
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Incorrect email or password")

    token = create_access_token({"sub": user.email, "role": user.role.name})
    return TokenResponse(
        access_token=token,
        user_id=user.id,
        role=user.role.name,
        email=user.email,
    )


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return UserOut(
        id=current_user.id,
        full_name=current_user.full_name,
        email=current_user.email,
        phone=current_user.phone,
        role=current_user.role.name,
    )


@router.get("/roles")
def list_roles(db: Session = Depends(get_db)):
    return db.query(Role).all()
