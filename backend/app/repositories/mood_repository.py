import uuid
from datetime import date, datetime, timedelta
from typing import List, Optional

from sqlalchemy import func, select, cast, Date
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.mood_entry import MoodEntry


async def save_mood_entry(
    db: AsyncSession,
    session_id: uuid.UUID,
    mood: str,
    mood_score: int,
    energy_level: int,
    note: Optional[str] = None,
    weather_icon: Optional[str] = None,
) -> MoodEntry:
    entry = MoodEntry(
        session_id=session_id,
        mood=mood,
        mood_score=mood_score,
        energy_level=energy_level,
        note=note,
        weather_icon=weather_icon,
    )
    db.add(entry)
    await db.commit()
    await db.refresh(entry)
    return entry


async def get_mood_entries(
    db: AsyncSession, session_id: uuid.UUID, limit: int = 30, offset: int = 0
) -> List[MoodEntry]:
    result = await db.execute(
        select(MoodEntry)
        .where(MoodEntry.session_id == session_id)
        .order_by(MoodEntry.created_at.desc())
        .limit(limit)
        .offset(offset)
    )
    return list(result.scalars().all())


async def get_mood_entries_between(
    db: AsyncSession, session_id: uuid.UUID, start: datetime, end: datetime
) -> List[MoodEntry]:
    result = await db.execute(
        select(MoodEntry)
        .where(
            MoodEntry.session_id == session_id,
            MoodEntry.created_at >= start,
            MoodEntry.created_at < end,
        )
        .order_by(MoodEntry.created_at.asc())
    )
    return list(result.scalars().all())


async def get_streak(db: AsyncSession, session_id: uuid.UUID) -> int:
    """연속 기록 일수를 계산합니다."""
    result = await db.execute(
        select(cast(MoodEntry.created_at, Date).label("entry_date"))
        .where(MoodEntry.session_id == session_id)
        .group_by("entry_date")
        .order_by(cast(MoodEntry.created_at, Date).desc())
    )
    dates = [row[0] for row in result.all()]

    if not dates:
        return 0

    today = date.today()
    # 오늘 또는 어제부터 시작
    if dates[0] != today and dates[0] != today - timedelta(days=1):
        return 0

    streak = 1
    for i in range(1, len(dates)):
        if dates[i - 1] - dates[i] == timedelta(days=1):
            streak += 1
        else:
            break

    return streak


async def get_national_weather_today(db: AsyncSession):
    """오늘 전체 사용자 감정 익명 집계"""
    today_start = datetime.combine(date.today(), datetime.min.time())
    result = await db.execute(
        select(
            func.avg(MoodEntry.mood_score).label("avg_score"),
            func.count().label("count"),
        )
        .where(MoodEntry.created_at >= today_start)
    )
    row = result.one()
    return {"avg_score": float(row.avg_score) if row.avg_score else 0, "count": row.count}


async def get_weekly_weather(
    db: AsyncSession, session_id: uuid.UUID
) -> List[dict]:
    """주간 날씨 예보 데이터"""
    today = date.today()
    period_start = today - timedelta(days=6)
    start_dt = datetime.combine(period_start, datetime.min.time())
    end_dt = datetime.combine(today + timedelta(days=1), datetime.min.time())

    result = await db.execute(
        select(
            cast(MoodEntry.created_at, Date).label("entry_date"),
            func.avg(MoodEntry.mood_score).label("avg_score"),
            func.max(MoodEntry.weather_icon).label("weather_icon"),
        )
        .where(
            MoodEntry.session_id == session_id,
            MoodEntry.created_at >= start_dt,
            MoodEntry.created_at < end_dt,
        )
        .group_by("entry_date")
        .order_by("entry_date")
    )
    return [
        {"date": str(row.entry_date), "avg_score": float(row.avg_score), "weather_icon": row.weather_icon}
        for row in result.all()
    ]


async def get_today_entry_count(db: AsyncSession, session_id: uuid.UUID) -> int:
    today_start = datetime.combine(date.today(), datetime.min.time())
    result = await db.execute(
        select(func.count())
        .select_from(MoodEntry)
        .where(
            MoodEntry.session_id == session_id,
            MoodEntry.created_at >= today_start,
        )
    )
    return result.scalar_one()
