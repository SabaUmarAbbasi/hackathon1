from sqlalchemy.orm import Session
from typing import Optional

from src.models.profile import Profile


def create_profile(db: Session, user_id: str, software_experience: str = "beginner", hardware_experience: str = "beginner") -> Profile:
    """
    Create a profile for a user
    """
    # Validate experience levels
    valid_levels = ["beginner", "intermediate", "advanced"]
    if software_experience not in valid_levels:
        software_experience = "beginner"
    if hardware_experience not in valid_levels:
        hardware_experience = "beginner"

    # Create the profile
    db_profile = Profile(
        user_id=user_id,
        software_experience=software_experience,
        hardware_experience=hardware_experience
    )

    # Add profile to database
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)

    return db_profile


def get_profile_by_user_id(db: Session, user_id: str) -> Optional[Profile]:
    """
    Get a profile by user ID
    """
    return db.query(Profile).filter(Profile.user_id == user_id).first()


def get_profile_by_id(db: Session, profile_id: str) -> Optional[Profile]:
    """
    Get a profile by its ID
    """
    return db.query(Profile).filter(Profile.id == profile_id).first()


def update_profile(db: Session, user_id: str, software_experience: Optional[str] = None, hardware_experience: Optional[str] = None) -> Optional[Profile]:
    """
    Update a user's profile
    """
    profile = get_profile_by_user_id(db, user_id)
    if profile:
        if software_experience is not None:
            profile.software_experience = software_experience
        if hardware_experience is not None:
            profile.hardware_experience = hardware_experience

        profile = db.merge(profile)
        db.commit()
        db.refresh(profile)

    return profile


def delete_profile(db: Session, user_id: str) -> bool:
    """
    Delete a user's profile
    """
    profile = get_profile_by_user_id(db, user_id)
    if profile:
        db.delete(profile)
        db.commit()
        return True
    return False