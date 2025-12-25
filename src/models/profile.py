from sqlalchemy import Column, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from src.database import Base
from pydantic import BaseModel
from typing import Optional
import uuid


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), unique=True, nullable=False, index=True)
    software_experience = Column(String, nullable=False, default="beginner")  # beginner, intermediate, advanced
    hardware_experience = Column(String, nullable=False, default="beginner")  # beginner, intermediate, advanced
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())


# Pydantic models for API requests/responses
class ProfileBase(BaseModel):
    user_id: str
    software_experience: str
    hardware_experience: str


class ProfileCreate(BaseModel):
    software_experience: str = "beginner"
    hardware_experience: str = "beginner"


class ProfileUpdate(BaseModel):
    software_experience: Optional[str] = None
    hardware_experience: Optional[str] = None


class ProfileResponse(ProfileBase):
    id: str
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True