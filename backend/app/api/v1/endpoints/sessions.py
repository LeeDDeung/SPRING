import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.db.models.user_session import UserSession
from app.db.session import get_db
from app.schemas.session import CreateSessionRequest, SessionResponse

router = APIRouter()


@router.post("/sessions", response_model=SessionResponse, status_code=201)
async def create_session(request: CreateSessionRequest, db: AsyncSession = Depends(get_db)):
    session = UserSession(nickname=request.nickname)
    db.add(session)
    await db.commit()
    await db.refresh(session)
    logger.info("Session created: %s (%s)", session.id, session.nickname)
    return session


@router.get("/sessions/{session_id}", response_model=SessionResponse)
async def get_session(session_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UserSession).where(UserSession.id == session_id))
    session = result.scalar_one_or_none()
    if not session:
        raise HTTPException(status_code=404, detail="세션을 찾을 수 없습니다.")
    return session
