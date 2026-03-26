import uuid
from datetime import datetime, timezone
from typing import List, Optional

from sqlalchemy import select, func, distinct
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.achievement import Achievement
from app.db.models.mood_entry import MoodEntry
from app.repositories.mood_repository import get_streak

ACHIEVEMENT_DEFINITIONS = {
    "first_diary": {
        "emoji": "🌱",
        "title": "첫 새싹",
        "description": "첫 다이어리 기록",
        "message": "모든 성장은 작은 시작에서 비롯돼요",
    },
    "streak_7": {
        "emoji": "🔥",
        "title": "일주일의 기적",
        "description": "7일 연속 기록",
        "message": "꾸준함이 당신의 가장 큰 힘이에요",
    },
    "rainbow_emotions": {
        "emoji": "🌈",
        "title": "무지개 감정",
        "description": "5가지 이상 다른 감정 기록",
        "message": "다양한 감정을 느끼는 것, 그 자체가 건강해요",
    },
    "night_owl": {
        "emoji": "🦉",
        "title": "올빼미의 고백",
        "description": "새벽 2~5시에 챗봇 이용",
        "message": "이 밤이 지나면 새벽이 와요",
    },
    "time_traveler": {
        "emoji": "💌",
        "title": "타임트래블러",
        "description": "첫 타임캡슐 개봉",
        "message": "과거의 당신이 보낸 선물이에요",
    },
    "four_seasons": {
        "emoji": "🌸🌊🍂❄️",
        "title": "사계절 마스터",
        "description": "4개 계절 테마 모두 이용",
        "message": "어떤 계절이든 당신은 빛나요",
    },
    "midnight_radio": {
        "emoji": "🎵",
        "title": "심야 라디오",
        "description": "밤 10시 이후 3회 추천",
        "message": "잠 못 드는 밤의 DJ 모드가 해금되었어요",
    },
}


async def get_achievements(db: AsyncSession, session_id: uuid.UUID) -> List[dict]:
    result = await db.execute(
        select(Achievement).where(Achievement.session_id == session_id)
    )
    unlocked = {a.achievement_key: a.unlocked_at for a in result.scalars().all()}

    achievements = []
    for key, defn in ACHIEVEMENT_DEFINITIONS.items():
        achievements.append({
            "key": key,
            **defn,
            "unlocked": key in unlocked,
            "unlocked_at": unlocked.get(key),
        })
    return achievements


async def check_and_unlock(
    db: AsyncSession, session_id: uuid.UUID, trigger: str
) -> Optional[dict]:
    """트리거 이벤트에 따라 업적 달성 여부를 확인하고 해금한다."""
    # 이미 해금된 업적 목록
    result = await db.execute(
        select(Achievement.achievement_key).where(Achievement.session_id == session_id)
    )
    unlocked = {r[0] for r in result.all()}

    key_to_check = None

    if trigger == "diary_created" and "first_diary" not in unlocked:
        key_to_check = "first_diary"

    elif trigger == "diary_created" and "streak_7" not in unlocked:
        streak = await get_streak(db, session_id)
        if streak >= 7:
            key_to_check = "streak_7"

    elif trigger == "diary_created" and "rainbow_emotions" not in unlocked:
        res = await db.execute(
            select(func.count(distinct(MoodEntry.mood))).where(
                MoodEntry.session_id == session_id
            )
        )
        count = res.scalar_one()
        if count >= 5:
            key_to_check = "rainbow_emotions"

    elif trigger == "capsule_opened" and "time_traveler" not in unlocked:
        key_to_check = "time_traveler"

    elif trigger == "chatbot_used":
        now = datetime.now(timezone.utc)
        hour = now.hour
        if 2 <= hour < 5 and "night_owl" not in unlocked:
            key_to_check = "night_owl"

    if key_to_check and key_to_check not in unlocked:
        achievement = Achievement(
            session_id=session_id,
            achievement_key=key_to_check,
        )
        db.add(achievement)
        await db.commit()
        return {
            "key": key_to_check,
            **ACHIEVEMENT_DEFINITIONS[key_to_check],
            "unlocked": True,
        }

    return None
