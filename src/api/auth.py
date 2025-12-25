from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
import uuid

from src.database import get_db
from src.models.user import User, UserCreate, UserResponse
from src.models.profile import Profile, ProfileCreate
from src.utils.security import get_password_hash, validate_email, validate_password_strength
from src.utils.jwt import create_access_token, create_refresh_token
from src.middleware.auth import JWTBearer
from src.services.user_service import create_user, get_user_by_email
from src.services.profile_service import create_profile

router = APIRouter()


@router.post("/register", response_model=dict)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user
    """
    # Validate email format
    if not validate_email(user_data.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid email format"
        )

    # Validate password strength
    password_validation = validate_password_strength(user_data.password)
    if password_validation is not True:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=password_validation
        )

    # Check if user already exists
    existing_user = get_user_by_email(db, user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    # Create the user
    user = create_user(
        db=db,
        email=user_data.email,
        password=user_data.password,
        software_experience=user_data.software_experience,
        hardware_experience=user_data.hardware_experience
    )

    # Create access and refresh tokens
    access_token = create_access_token(data={"user_id": user.id, "email": user.email})
    refresh_token = create_refresh_token(data={"user_id": user.id, "email": user.email})

    from fastapi.responses import JSONResponse

    response = JSONResponse(content={
        "success": True,
        "user": {
            "id": user.id,
            "email": user.email
        },
        "token": access_token,
        "refresh_token": refresh_token
    })

    # Set secure cookies for tokens
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax",
        max_age=1800  # 30 minutes
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax",
        max_age=604800  # 7 days
    )

    return response


@router.post("/login", response_model=dict)
async def login(email: str, password: str, db: Session = Depends(get_db)):
    """
    Authenticate a user and return tokens
    """
    # Use the authenticate_user service function
    from src.services.user_service import authenticate_user
    user = authenticate_user(db, email, password)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access and refresh tokens
    access_token = create_access_token(data={"user_id": user.id, "email": user.email})
    refresh_token = create_refresh_token(data={"user_id": user.id, "email": user.email})

    from fastapi.responses import JSONResponse

    response = JSONResponse(content={
        "success": True,
        "user": {
            "id": user.id,
            "email": user.email
        },
        "token": access_token,
        "refresh_token": refresh_token
    })

    # Set secure cookies for tokens
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax",
        max_age=1800  # 30 minutes
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax",
        max_age=604800  # 7 days
    )

    return response


@router.post("/logout", response_model=dict)
async def logout(request, db: Session = Depends(get_db)):
    """
    Logout a user by invalidating their token
    """
    # The JWTBearer middleware sets the user data in request.state.user
    if not hasattr(request.state, 'user') or not request.state.user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # In a real implementation, we would add the token to a blacklist/jti store
    # For now, we just return success to indicate the client should clear the token
    return {"success": True}


@router.post("/refresh", response_model=dict)
async def refresh_token(request, db: Session = Depends(get_db)):
    """
    Refresh an access token using a refresh token
    """
    # We need to check for refresh token in a different way than access token
    # For this implementation, we'll expect the refresh token in the request body
    from fastapi import Form
    from src.utils.jwt import verify_refresh_token

    # In a real implementation, we'd get the refresh token from the request body
    # For this implementation, we'll create a new endpoint that accepts refresh token
    pass


# We'll create a separate endpoint to handle refresh tokens
@router.post("/token/refresh", response_model=dict)
async def refresh_access_token(refresh_token: str = Form(...), db: Session = Depends(get_db)):
    """
    Refresh an access token using a refresh token
    """
    from src.utils.jwt import verify_refresh_token

    token_data = verify_refresh_token(refresh_token)
    if not token_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Get the user to make sure they still exist and are active
    user = get_user_by_email(db, token_data.email)
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists or is inactive",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create new access token
    new_access_token = create_access_token(data={"user_id": user.id, "email": user.email})
    new_refresh_token = create_refresh_token(data={"user_id": user.id, "email": user.email})

    return {
        "success": True,
        "access_token": new_access_token,
        "refresh_token": new_refresh_token,
        "token_type": "bearer"
    }


@router.get("/profile", response_model=dict)
async def get_profile(request, db: Session = Depends(get_db)):
    """
    Get the current user's profile
    """
    from src.services.profile_service import get_profile_by_user_id

    # The JWTBearer middleware sets the user data in request.state.user
    if not hasattr(request.state, 'user') or not request.state.user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id = request.state.user.user_id

    profile = get_profile_by_user_id(db, user_id)
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )

    return {
        "success": True,
        "profile": {
            "user_id": profile.user_id,
            "software_experience": profile.software_experience,
            "hardware_experience": profile.hardware_experience
        }
    }


@router.put("/profile", response_model=dict)
async def update_profile(
    request,
    software_experience: Optional[str] = None,
    hardware_experience: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Update the current user's profile
    """
    from src.services.profile_service import update_profile

    # The JWTBearer middleware sets the user data in request.state.user
    if not hasattr(request.state, 'user') or not request.state.user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id = request.state.user.user_id

    # Validate experience levels
    valid_levels = ["beginner", "intermediate", "advanced"]
    if software_experience and software_experience not in valid_levels:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid software experience level"
        )

    if hardware_experience and hardware_experience not in valid_levels:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid hardware experience level"
        )

    profile = update_profile(
        db,
        user_id,
        software_experience=software_experience,
        hardware_experience=hardware_experience
    )

    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )

    return {
        "success": True,
        "profile": {
            "user_id": profile.user_id,
            "software_experience": profile.software_experience,
            "hardware_experience": profile.hardware_experience
        }
    }