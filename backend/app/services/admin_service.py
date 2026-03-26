import hashlib
import time
import uuid
from datetime import datetime, timedelta, timezone
from typing import Dict, List, Tuple

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.logging import logger
from app.db.models.chat_message import ChatMessage
from app.db.models.recommendation import RecommendationRequest
from app.db.models.user_session import UserSession
from app.schemas.admin import StatsResponse, UserSummary

# 간단한 인메모리 토큰 저장소
_admin_tokens: Dict[str, float] = {}  # token -> expires_at timestamp

# 실패 횟수 추적 (IP 기반)
_failed_attempts: Dict[str, Tuple[int, float]] = {}  # ip -> (count, first_attempt_time)


def verify_admin_code(code: str, client_ip: str) -> str:
    """관리자 코드를 검증하고 토큰을 반환한다."""
    # 잠금 확인
    if client_ip in _failed_attempts:
        count, first_time = _failed_attempts[client_ip]
        if count >= 5 and time.time() - first_time < 600:  # 10분 잠금
            raise ValueError("너무 많은 시도입니다. 10분 후 다시 시도해주세요.")
        if time.time() - first_time >= 600:
            del _failed_attempts[client_ip]

    if code != settings.admin_secret_code:
        # 실패 기록
        if client_ip in _failed_attempts:
            count, first_time = _failed_attempts[client_ip]
            _failed_attempts[client_ip] = (count + 1, first_time)
        else:
            _failed_attempts[client_ip] = (1, time.time())
        raise ValueError("잘못된 관리자 코드입니다.")

    # 성공 - 토큰 생성
    if client_ip in _failed_attempts:
        del _failed_attempts[client_ip]

    token = hashlib.sha256(f"{uuid.uuid4()}{time.time()}".encode()).hexdigest()
    expires_at = time.time() + 3600  # 1시간
    _admin_tokens[token] = expires_at
    logger.info("Admin token issued for IP=%s", client_ip)
    return token


def validate_admin_token(token: str) -> bool:
    """관리자 토큰의 유효성을 확인한다."""
    if token not in _admin_tokens:
        return False
    if time.time() > _admin_tokens[token]:
        del _admin_tokens[token]
        return False
    return True


async def get_all_users(db: AsyncSession) -> List[UserSummary]:
    """모든 사용자 요약 정보를 조회한다."""
    sessions = await db.execute(
        select(UserSession).order_by(UserSession.created_at.desc())
    )
    users = []
    for session in sessions.scalars().all():
        rec_count = await db.execute(
            select(func.count()).where(RecommendationRequest.session_id == session.id)
        )
        chat_count = await db.execute(
            select(func.count()).where(ChatMessage.session_id == session.id)
        )
        users.append(UserSummary(
            session_id=session.id,
            nickname=session.nickname,
            created_at=session.created_at,
            last_active_at=session.last_active_at,
            recommendation_count=rec_count.scalar() or 0,
            chat_count=chat_count.scalar() or 0,
        ))
    return users


async def get_stats(db: AsyncSession) -> StatsResponse:
    """전체 통계를 조회한다."""
    total_users = (await db.execute(select(func.count()).select_from(UserSession))).scalar() or 0

    today_start = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    today_active = (await db.execute(
        select(func.count()).where(UserSession.last_active_at >= today_start)
    )).scalar() or 0

    total_recs = (await db.execute(
        select(func.count()).select_from(RecommendationRequest)
    )).scalar() or 0

    total_chats = (await db.execute(
        select(func.count()).select_from(ChatMessage)
    )).scalar() or 0

    return StatsResponse(
        total_users=total_users,
        today_active_users=today_active,
        total_recommendations=total_recs,
        total_chats=total_chats,
    )
