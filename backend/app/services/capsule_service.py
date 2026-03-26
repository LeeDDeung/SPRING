import uuid
from datetime import date, datetime, timedelta, timezone
from typing import List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.time_capsule import TimeCapsule
from app.schemas.capsule import (
    CapsuleCreate, CapsuleResponse, CapsuleListItem, CapsuleListResponse,
)
from app.services.openai_service import call_openai


async def create_capsule(
    db: AsyncSession, session_id: uuid.UUID, data: CapsuleCreate
) -> CapsuleResponse:
    # 최소 7일 후 검증
    min_date = date.today() + timedelta(days=7)
    if data.open_date < min_date:
        raise ValueError("개봉일은 최소 7일 후여야 합니다.")

    # AI 응원 메시지 생성
    encouragement = await call_openai(
        system_prompt=(
            "당신은 따뜻한 감정 상담사입니다. "
            "사용자의 현재 감정을 보고, 미래의 자신에게 보내는 타임캡슐에 동봉할 "
            "짧은 응원 메시지(1~2문장)를 한국어로 작성해주세요. "
            "따뜻하고 희망적인 톤으로."
        ),
        user_prompt=f"사용자의 현재 감정: {data.current_mood}\n편지 내용 요약: {data.letter_content[:200]}",
        temperature=0.8,
    )

    capsule = TimeCapsule(
        session_id=session_id,
        current_mood=data.current_mood,
        letter_content=data.letter_content,
        ai_encouragement=encouragement.strip(),
        open_date=data.open_date,
    )
    db.add(capsule)
    await db.commit()
    await db.refresh(capsule)

    return _to_response(capsule)


async def get_capsule_list(
    db: AsyncSession, session_id: uuid.UUID
) -> CapsuleListResponse:
    result = await db.execute(
        select(TimeCapsule)
        .where(TimeCapsule.session_id == session_id)
        .order_by(TimeCapsule.created_at.desc())
    )
    capsules = list(result.scalars().all())
    today = date.today()

    items = []
    openable = 0
    for c in capsules:
        can_open = not c.is_opened and c.open_date <= today
        if can_open:
            openable += 1
        items.append(CapsuleListItem(
            id=c.id,
            current_mood=c.current_mood,
            open_date=c.open_date,
            is_opened=c.is_opened,
            can_open=can_open,
            created_at=c.created_at,
        ))

    return CapsuleListResponse(capsules=items, total=len(items), openable_count=openable)


async def open_capsule(
    db: AsyncSession, session_id: uuid.UUID, capsule_id: int
) -> CapsuleResponse:
    result = await db.execute(
        select(TimeCapsule).where(
            TimeCapsule.id == capsule_id,
            TimeCapsule.session_id == session_id,
        )
    )
    capsule = result.scalar_one_or_none()
    if not capsule:
        raise ValueError("캡슐을 찾을 수 없습니다.")
    if capsule.is_opened:
        return _to_response(capsule)
    if capsule.open_date > date.today():
        raise ValueError("아직 개봉일이 아닙니다.")

    # AI 회고 메시지 생성
    reflection = await call_openai(
        system_prompt=(
            "당신은 따뜻한 감정 상담사입니다. "
            "사용자가 과거에 보낸 타임캡슐을 지금 열었습니다. "
            "과거의 감정과 편지를 보고, '그때와 지금을 비교하는 따뜻한 한마디'를 "
            "한국어 1~2문장으로 작성해주세요."
        ),
        user_prompt=(
            f"작성 당시 감정: {capsule.current_mood}\n"
            f"편지 내용: {capsule.letter_content[:300]}\n"
            f"작성일: {capsule.created_at.strftime('%Y년 %m월 %d일')}\n"
            f"오늘: {date.today().strftime('%Y년 %m월 %d일')}"
        ),
        temperature=0.8,
    )

    capsule.is_opened = True
    capsule.opened_at = datetime.now(timezone.utc)
    capsule.ai_reflection = reflection.strip()
    await db.commit()
    await db.refresh(capsule)

    return _to_response(capsule)


def _to_response(capsule: TimeCapsule) -> CapsuleResponse:
    return CapsuleResponse(
        id=capsule.id,
        current_mood=capsule.current_mood,
        letter_content=capsule.letter_content,
        ai_encouragement=capsule.ai_encouragement,
        open_date=capsule.open_date,
        is_opened=capsule.is_opened,
        ai_reflection=capsule.ai_reflection,
        created_at=capsule.created_at,
        opened_at=capsule.opened_at,
    )
