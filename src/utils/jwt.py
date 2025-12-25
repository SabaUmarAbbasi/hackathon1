from datetime import datetime, timedelta
from typing import Optional
import jwt
from jwt import PyJWTError
from pydantic import BaseModel
import os
from src.models.user import UserResponse


# Get secret key from environment or use default
SECRET_KEY = os.getenv("AUTH_SECRET", "your-super-secret-auth-key-here-32-characters-minimum")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))
REFRESH_TOKEN_EXPIRE_DAYS = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7"))


class TokenData(BaseModel):
    user_id: str
    email: str


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """
    Create an access token with the provided data
    """
    to_encode = data.copy()

    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode.update({"exp": expire, "type": "access"})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def create_refresh_token(data: dict):
    """
    Create a refresh token with the provided data
    """
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire, "type": "refresh"})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def verify_token(token: str) -> Optional[TokenData]:
    """
    Verify a token and return the token data if valid
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("user_id")
        email: str = payload.get("email")

        if user_id is None or email is None:
            return None

        token_type = payload.get("type")
        if token_type != "access":
            return None

        return TokenData(user_id=user_id, email=email)
    except PyJWTError:
        return None


def verify_refresh_token(token: str) -> Optional[TokenData]:
    """
    Verify a refresh token and return the token data if valid
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("user_id")
        email: str = payload.get("email")

        if user_id is None or email is None:
            return None

        token_type = payload.get("type")
        if token_type != "refresh":
            return None

        return TokenData(user_id=user_id, email=email)
    except PyJWTError:
        return None


def decode_token(token: str) -> Optional[dict]:
    """
    Decode a token without verification (use carefully)
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM], options={"verify_signature": False})
        return payload
    except PyJWTError:
        return None