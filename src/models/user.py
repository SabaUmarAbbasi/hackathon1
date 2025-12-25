from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from src.database import Base
from pydantic import BaseModel
from typing import Optional
import uuid


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())


# Pydantic models for API requests/responses
class UserBase(BaseModel):
    email: str


class UserCreate(UserBase):
    password: str
    software_experience: Optional[str] = "beginner"
    hardware_experience: Optional[str] = "beginner"


class UserUpdate(BaseModel):
    software_experience: Optional[str] = None
    hardware_experience: Optional[str] = None


class UserResponse(UserBase):
    id: str
    is_active: bool

    class Config:
        from_attributes = True