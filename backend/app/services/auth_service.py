from __future__ import annotations

import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.db.models.user import User
from app.db.models.user_session import UserSession

# JWT config
SECRET_KEY = settings.admin_secret_code + "_jwt_secret_2026"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24 * 7  # 7 days

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def create_access_token(user_id: int, session_id: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    payload = {
        "sub": str(user_id),
        "sid": session_id,
        "exp": expire,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return None


async def register_user(db: AsyncSession, email: str, password: str, nickname: str) -> User:
    # Check duplicate email
    result = await db.execute(select(User).where(User.email == email))
    if result.scalar_one_or_none():
        raise ValueError("이미 사용 중인 이메일입니다.")

    # Create a session for this user
    session = UserSession(nickname=nickname)
    db.add(session)
    await db.flush()

    user = User(
        email=email,
        hashed_password=hash_password(password),
        nickname=nickname,
        session_id=session.id,
        is_admin=False,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


async def authenticate_user(db: AsyncSession, email: str, password: str) -> User:
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    if not user or not verify_password(password, user.hashed_password):
        raise ValueError("이메일 또는 비밀번호가 올바르지 않습니다.")

    # Update last login
    user.last_login_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(user)
    return user


async def get_user_by_id(db: AsyncSession, user_id: int) -> Optional[User]:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


def verify_google_token(id_token_str: str) -> dict:
    """Verify a Google ID token and return user info (email, name, sub)."""
    from google.oauth2 import id_token as google_id_token
    from google.auth.transport import requests as google_requests

    client_id = settings.google_client_id
    if not client_id:
        raise ValueError("Google 로그인이 설정되지 않았습니다.")

    try:
        idinfo = google_id_token.verify_oauth2_token(
            id_token_str,
            google_requests.Request(),
            client_id,
        )
        return {
            "email": idinfo["email"],
            "name": idinfo.get("name", ""),
            "sub": idinfo["sub"],
        }
    except Exception:
        raise ValueError("유효하지 않은 Google 인증 토큰입니다.")


async def google_login_or_register(db: AsyncSession, google_id_token_str: str) -> User:
    """Verify Google token, then login or auto-register the user."""
    info = verify_google_token(google_id_token_str)
    email = info["email"]

    # Check if user already exists
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if user:
        # Existing user — update last login
        user.last_login_at = datetime.now(timezone.utc)
        await db.commit()
        await db.refresh(user)
        return user

    # New user — auto-register
    # Use Google name as nickname (truncate to 15 chars, fallback to email prefix)
    raw_name = info.get("name", "") or email.split("@")[0]
    # Clean nickname: keep only valid chars
    import re
    nickname = re.sub(r"[^a-zA-Z0-9가-힣_]", "", raw_name)[:15]
    if len(nickname) < 2:
        nickname = email.split("@")[0][:15]

    session = UserSession(nickname=nickname)
    db.add(session)
    await db.flush()

    # Google users get a random unusable password (they auth via Google)
    user = User(
        email=email,
        hashed_password=hash_password(uuid.uuid4().hex),
        nickname=nickname,
        session_id=session.id,
        is_admin=False,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user
