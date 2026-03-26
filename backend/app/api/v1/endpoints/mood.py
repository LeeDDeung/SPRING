import uuid
from typing import List

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.api.deps import get_session_id_from_auth_or_header
from app.schemas.mood import (
    MoodEntryCreate, MoodEntryResponse, MoodWeeklyReport,
    WeeklyWeatherForecast, NationalWeather,
)
from app.services import mood_service

router = APIRouter()


@router.post("/mood", response_model=MoodEntryResponse, status_code=201)
async def create_mood_entry(
    body: MoodEntryCreate,
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    return await mood_service.create_mood_entry(
        db,
        session_id,
        body.mood,
        body.mood_score,
        body.energy_level,
        body.note,
        body.weather_icon,
    )


@router.get("/mood", response_model=List[MoodEntryResponse])
async def get_mood_history(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    limit: int = Query(30, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: AsyncSession = Depends(get_db),
):
    return await mood_service.get_history(db, session_id, limit, offset)


@router.get("/mood/report", response_model=MoodWeeklyReport)
async def get_weekly_report(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    return await mood_service.get_weekly_report(db, session_id)


@router.get("/mood/streak")
async def get_streak(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    streak = await mood_service.get_streak(db, session_id)
    return {"streak": streak}


@router.get("/mood/national-weather", response_model=NationalWeather)
async def get_national_weather(
    db: AsyncSession = Depends(get_db),
):
    return await mood_service.get_national_weather(db)


@router.get("/mood/weekly-forecast", response_model=WeeklyWeatherForecast)
async def get_weekly_forecast(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    return await mood_service.get_weekly_forecast(db, session_id)
