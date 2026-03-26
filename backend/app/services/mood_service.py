import uuid
from collections import Counter
from datetime import date, datetime, timedelta
from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories import mood_repository
from app.schemas.mood import (
    MoodEntryResponse, MoodTrendDay, MoodWeeklyReport,
    WeatherForecastDay, WeeklyWeatherForecast, NationalWeather,
)


async def create_mood_entry(
    db: AsyncSession,
    session_id: uuid.UUID,
    mood: str,
    mood_score: int,
    energy_level: int,
    note: Optional[str] = None,
    weather_icon: Optional[str] = None,
) -> MoodEntryResponse:
    entry = await mood_repository.save_mood_entry(
        db, session_id, mood, mood_score, energy_level, note, weather_icon
    )
    return MoodEntryResponse(
        id=entry.id,
        mood=entry.mood,
        mood_score=entry.mood_score,
        energy_level=entry.energy_level,
        note=entry.note,
        weather_icon=entry.weather_icon,
        created_at=entry.created_at,
    )


async def get_history(
    db: AsyncSession, session_id: uuid.UUID, limit: int = 30, offset: int = 0
):
    entries = await mood_repository.get_mood_entries(db, session_id, limit, offset)
    return [
        MoodEntryResponse(
            id=e.id,
            mood=e.mood,
            mood_score=e.mood_score,
            energy_level=e.energy_level,
            note=e.note,
            weather_icon=e.weather_icon,
            created_at=e.created_at,
        )
        for e in entries
    ]


async def get_weekly_report(
    db: AsyncSession, session_id: uuid.UUID
) -> MoodWeeklyReport:
    today = date.today()
    period_start = today - timedelta(days=6)  # 최근 7일
    start_dt = datetime.combine(period_start, datetime.min.time())
    end_dt = datetime.combine(today + timedelta(days=1), datetime.min.time())

    entries = await mood_repository.get_mood_entries_between(
        db, session_id, start_dt, end_dt
    )
    streak = await mood_repository.get_streak(db, session_id)

    if not entries:
        return MoodWeeklyReport(
            period_start=period_start.isoformat(),
            period_end=today.isoformat(),
            total_entries=0,
            avg_mood_score=0,
            avg_energy=0,
            most_frequent_mood="-",
            mood_distribution={},
            daily_trend=[],
            streak=streak,
        )

    mood_scores = [e.mood_score for e in entries]
    energy_levels = [e.energy_level for e in entries]
    moods = [e.mood for e in entries]
    mood_counter = Counter(moods)

    # 일별 트렌드
    daily = {}
    for e in entries:
        d = e.created_at.date().isoformat()
        if d not in daily:
            daily[d] = {"scores": [], "count": 0}
        daily[d]["scores"].append(e.mood_score)
        daily[d]["count"] += 1

    daily_trend = [
        MoodTrendDay(
            date=d,
            avg_score=round(sum(v["scores"]) / len(v["scores"]), 1),
            count=v["count"],
        )
        for d, v in sorted(daily.items())
    ]

    return MoodWeeklyReport(
        period_start=period_start.isoformat(),
        period_end=today.isoformat(),
        total_entries=len(entries),
        avg_mood_score=round(sum(mood_scores) / len(mood_scores), 1),
        avg_energy=round(sum(energy_levels) / len(energy_levels), 1),
        most_frequent_mood=mood_counter.most_common(1)[0][0],
        mood_distribution=dict(mood_counter),
        daily_trend=daily_trend,
        streak=streak,
    )


async def get_streak(db: AsyncSession, session_id: uuid.UUID) -> int:
    return await mood_repository.get_streak(db, session_id)


WEATHER_SCORE_MAP = [
    (4.5, "☀️", "맑음"),
    (3.5, "🌤️", "대체로 맑음"),
    (2.5, "⛅", "흐림"),
    (1.5, "🌧️", "비"),
    (0, "⛈️", "폭풍"),
]


def _score_to_weather(avg_score: float) -> tuple[str, str]:
    for threshold, icon, label in WEATHER_SCORE_MAP:
        if avg_score >= threshold:
            return icon, label
    return "⛈️", "폭풍"


async def get_national_weather(db: AsyncSession) -> NationalWeather:
    data = await mood_repository.get_national_weather_today(db)
    if data["count"] == 0:
        return NationalWeather(
            weather_icon="☀️",
            weather_label="데이터 없음",
            avg_score=0,
            participant_count=0,
        )
    icon, label = _score_to_weather(data["avg_score"])
    return NationalWeather(
        weather_icon=icon,
        weather_label=label,
        avg_score=round(data["avg_score"], 1),
        participant_count=data["count"],
    )


async def get_weekly_forecast(
    db: AsyncSession, session_id: uuid.UUID
) -> WeeklyWeatherForecast:
    today = date.today()
    raw = await mood_repository.get_weekly_weather(db, session_id)
    raw_map = {r["date"]: r for r in raw}

    days = []
    sunny_count = 0
    for i in range(7):
        d = (today - timedelta(days=6 - i)).isoformat()
        if d in raw_map:
            r = raw_map[d]
            icon = r["weather_icon"] or _score_to_weather(r["avg_score"])[0]
            days.append(WeatherForecastDay(date=d, weather_icon=icon, mood_score=round(r["avg_score"], 1)))
            if r["avg_score"] >= 3.5:
                sunny_count += 1
        else:
            days.append(WeatherForecastDay(date=d, weather_icon=None, mood_score=None))

    if sunny_count >= 5:
        message = f"이번 주 당신의 마음에는 맑은 날이 {sunny_count}일이나 되었어요! ☀️"
    elif sunny_count >= 3:
        message = f"이번 주 맑은 날이 {sunny_count}일이에요. 잘 하고 계세요 🌤️"
    else:
        message = "힘든 한 주였을 수 있어요. 당신은 충분히 잘 하고 있어요 💙"

    return WeeklyWeatherForecast(days=days, sunny_count=sunny_count, message=message)
