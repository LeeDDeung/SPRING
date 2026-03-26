import uuid
from datetime import datetime, timedelta, timezone
from typing import List

from fastapi import APIRouter, Depends, Header, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.chat_message import ChatMessage
from app.db.models.recommendation import RecommendationRequest, RecommendationResult
from app.db.session import get_db
from app.schemas.admin import (
    AdminVerifyRequest,
    AdminVerifyResponse,
    StatsResponse,
    UserSummary,
)
from app.schemas.chatbot import ChatMessageOut
from app.services.admin_service import get_all_users, get_stats, validate_admin_token, verify_admin_code

router = APIRouter(prefix="/admin")


def _require_admin(x_admin_token: str = Header(...)):
    if not validate_admin_token(x_admin_token):
        raise HTTPException(status_code=403, detail="유효하지 않은 관리자 토큰입니다.")


@router.post("/verify", response_model=AdminVerifyResponse)
async def admin_verify(request: AdminVerifyRequest, req: Request):
    client_ip = req.client.host if req.client else "unknown"
    try:
        token = verify_admin_code(request.code, client_ip)
        expires_at = datetime.now(timezone.utc) + timedelta(hours=1)
        return AdminVerifyResponse(token=token, expires_at=expires_at)
    except ValueError as e:
        raise HTTPException(status_code=403, detail=str(e))


@router.get("/users", response_model=List[UserSummary], dependencies=[Depends(_require_admin)])
async def list_users(db: AsyncSession = Depends(get_db)):
    return await get_all_users(db)


@router.get("/stats", response_model=StatsResponse, dependencies=[Depends(_require_admin)])
async def stats(db: AsyncSession = Depends(get_db)):
    return await get_stats(db)


@router.get("/users/{session_id}/recommendations", dependencies=[Depends(_require_admin)])
async def user_recommendations(session_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(RecommendationRequest, RecommendationResult)
        .join(RecommendationResult, RecommendationRequest.id == RecommendationResult.request_id)
        .where(RecommendationRequest.session_id == session_id)
        .order_by(RecommendationRequest.created_at.desc())
    )
    rows = result.all()
    return [
        {
            "request": {
                "emotion": req.current_emotion,
                "energy": req.energy_level,
                "social": req.social_preference,
                "vibe": req.desired_vibe,
                "free_text": req.free_text,
                "created_at": req.created_at.isoformat(),
            },
            "result": {
                "title": res.recommendation_title,
                "activity": res.recommended_activity,
                "place": res.place_style,
                "music": res.music_mood,
                "comfort": res.comfort_message,
                "tip": res.action_tip,
            },
        }
        for req, res in rows
    ]


@router.get(
    "/users/{session_id}/chats",
    response_model=List[ChatMessageOut],
    dependencies=[Depends(_require_admin)],
)
async def user_chats(session_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.asc())
    )
    return list(result.scalars().all())
