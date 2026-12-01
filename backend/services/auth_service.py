"""
GreenPath AI — Authentication Service
JWT token creation, verification, password hashing, and database-independent demo authentication.
"""

import hashlib
import hmac
import logging
from datetime import datetime, timedelta
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from backend.config import settings
from backend.database.schemas import UserDocument, UserRole

logger = logging.getLogger(__name__)

# ----------------------------------------------------------------
# Password hashing context (bcrypt)
# ----------------------------------------------------------------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

DEMO_USER_ID = "demo-admin-001"
DEMO_PASSWORD_SHA256 = "a8c5831310b5ec3f051c33cbc27adadd07d290207ddb2590d5dadc57b1228e43"


def _get_jwt_secret() -> str:
    return settings.JWT_SECRET_KEY or settings.SECRET_KEY or "greenpath-demo-jwt-secret"


def _get_demo_email() -> str:
    return (settings.ADMIN_EMAIL or "admin@greenpath.ai").strip().lower()


def _build_demo_user() -> UserDocument:
    return UserDocument(
        id=DEMO_USER_ID,
        name=settings.ADMIN_NAME or "System Admin",
        email=_get_demo_email(),
        role=UserRole.ADMIN,
        is_active=True,
    )


def _verify_demo_password(plain_password: str) -> bool:
    if not plain_password:
        return False
    if settings.ADMIN_PASSWORD:
        return hmac.compare_digest(plain_password, settings.ADMIN_PASSWORD)
    digest = hashlib.sha256(plain_password.encode("utf-8")).hexdigest()
    return hmac.compare_digest(digest, DEMO_PASSWORD_SHA256)


# ================================================================
# PASSWORD UTILITIES
# ================================================================

def hash_password(plain_password: str) -> str:
    """Hash a plain-text password using bcrypt."""
    return pwd_context.hash(plain_password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plain-text password against a bcrypt hash."""
    return pwd_context.verify(plain_password, hashed_password)


# ================================================================
# JWT TOKEN UTILITIES
# ================================================================

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a signed JWT access token."""
    to_encode = data.copy()
    expire = datetime.utcnow() + (
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire, "type": "access"})
    return jwt.encode(to_encode, _get_jwt_secret(), algorithm=settings.JWT_ALGORITHM)


def create_refresh_token(data: dict) -> str:
    """Create a signed JWT refresh token (longer expiry)."""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire, "type": "refresh"})
    return jwt.encode(to_encode, _get_jwt_secret(), algorithm=settings.JWT_ALGORITHM)


def decode_token(token: str) -> Optional[dict]:
    """Decode and validate a JWT token. Returns payload or None."""
    try:
        payload = jwt.decode(
            token,
            _get_jwt_secret(),
            algorithms=[settings.JWT_ALGORITHM],
        )
        return payload
    except JWTError as e:
        logger.warning(f"JWT decode error: {e}")
        return None


# ================================================================
# USER HELPERS (Database-independent for demo auth)
# ================================================================

async def get_user_by_email(email: str) -> Optional[UserDocument]:
    """Fetch the demo user by email without requiring a database."""
    if email and email.strip().lower() == _get_demo_email():
        return _build_demo_user()
    return None


async def get_user_by_id(user_id: str) -> Optional[UserDocument]:
    """Fetch the demo user by ID without requiring a database."""
    if str(user_id) == DEMO_USER_ID:
        return _build_demo_user()
    return None


async def create_user(
    name: str,
    email: str,
    password: str,
    role: UserRole = UserRole.USER,
) -> UserDocument:
    """Registration is disabled in database-free demo mode."""
    raise ValueError("Database is disabled; use Demo Login.")


async def authenticate_user(email: str, password: str) -> Optional[UserDocument]:
    """
    Authenticate the demo user by email + password without database access.
    Returns the UserDocument on success, None on failure.
    """
    user = await get_user_by_email(email)
    if not user or not user.is_active:
        return None
    if not _verify_demo_password(password):
        return None
    return user


async def bootstrap_admin() -> None:
    """Demo authentication runs in-memory without database bootstrapping."""
    logger.info("Demo authentication active (database-independent).")
