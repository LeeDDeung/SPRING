"""Shared API dependencies for authentication."""
from __future__ import annotations

import uuid
from typing import Optional

from fastapi import Depends, Header, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.user import User
from app.db.session import get_db
from app.services.auth_service import decode_access_token, get_user_by_id


async def get_current_user(
    authorization: str = Header(..., alias="Authorization"),
    db: AsyncSession = Depends(get_db),
) -> User:
    """Extract and validate JWT from Authorization header."""
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="유효하지 않은 인증 토큰입니다.")

    token = authorization[7:]
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(status_code=401, detail="인증 토큰이 만료되었거나 유효하지 않습니다.")

    user_id = int(payload["sub"])
    user = await get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(status_code=401, detail="사용자를 찾을 수 없습니다.")
    return user


async def get_current_user_session_id(
    user: User = Depends(get_current_user),
) -> uuid.UUID:
    """Get the session_id tied to the authenticated user."""
    return user.session_id


async def get_session_id_from_auth_or_header(
    authorization: Optional[str] = Header(None, alias="Authorization"),
    x_session_id: Optional[str] = Header(None),
    db: AsyncSession = Depends(get_db),
) -> uuid.UUID:
    """Support both JWT auth and legacy X-Session-ID header.

    Prioritizes JWT if both are present.
    """
    # Try JWT first
    if authorization and authorization.startswith("Bearer "):
        token = authorization[7:]
        payload = decode_access_token(token)
        if payload and "sid" in payload:
            return uuid.UUID(payload["sid"])

    # Fall back to legacy X-Session-ID
    if x_session_id:
        try:
            return uuid.UUID(x_session_id)
        except ValueError:
            raise HTTPException(status_code=400, detail="유효하지 않은 세션 ID입니다.")

    raise HTTPException(status_code=401, detail="인증이 필요합니다.")
