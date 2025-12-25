from sqlalchemy.orm import Session
from typing import Optional

from src.models.user import User
from src.utils.security import get_password_hash
from src.models.profile import Profile


def create_user(db: Session, email: str, password: str, software_experience: str = "beginner", hardware_experience: str = "beginner") -> User:
    """
    Create a new user with the given email and password
    """
    # Hash the password
    hashed_password = get_password_hash(password)

    # Create the user
    db_user = User(
        email=email,
        password_hash=hashed_password
    )

    # Add user to database
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    # Create the user profile
    from src.services.profile_service import create_profile
    create_profile(db, db_user.id, software_experience, hardware_experience)

    return db_user


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    """
    Get a user by their email
    """
    return db.query(User).filter(User.email == email).first()


def get_user_by_id(db: Session, user_id: str) -> Optional[User]:
    """
    Get a user by their ID
    """
    return db.query(User).filter(User.id == user_id).first()


def update_user_password(db: Session, user_id: str, new_password: str) -> User:
    """
    Update a user's password
    """
    user = get_user_by_id(db, user_id)
    if user:
        user.password_hash = get_password_hash(new_password)
        user = db.merge(user)
        db.commit()
        db.refresh(user)
    return user


def deactivate_user(db: Session, user_id: str) -> User:
    """
    Deactivate a user account
    """
    user = get_user_by_id(db, user_id)
    if user:
        user.is_active = False
        user = db.merge(user)
        db.commit()
        db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str):
    """
    Authenticate a user by email and password
    """
    from src.utils.security import verify_password

    user = get_user_by_email(db, email)
    if not user or not user.is_active:
        return None

    if not verify_password(password, user.password_hash):
        return None

    return user


def activate_user(db: Session, user_id: str) -> User:
    """
    Activate a user account
    """
    user = get_user_by_id(db, user_id)
    if user:
        user.is_active = True
        user = db.merge(user)
        db.commit()
        db.refresh(user)
    return user