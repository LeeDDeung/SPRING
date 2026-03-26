from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, Field


class MoodEntryCreate(BaseModel):
    mood: str = Field(..., min_length=1, max_length=50, description="감정 키워드")
    mood_score: int = Field(..., ge=1, le=5, description="기분 점수 (1~5)")
    energy_level: int = Field(..., ge=1, le=5, description="에너지 수준 (1~5)")
    note: Optional[str] = Field(None, max_length=1000, description="자유 메모")
    weather_icon: Optional[str] = Field(None, max_length=10, description="마음 날씨 아이콘")


class MoodEntryResponse(BaseModel):
    id: int
    mood: str
    mood_score: int
    energy_level: int
    note: Optional[str]
    weather_icon: Optional[str]
    created_at: datetime


class MoodTrendDay(BaseModel):
    date: str  # YYYY-MM-DD
    avg_score: float
    count: int


class MoodWeeklyReport(BaseModel):
    period_start: str
    period_end: str
    total_entries: int
    avg_mood_score: float
    avg_energy: float
    most_frequent_mood: str
    mood_distribution: dict  # {mood: count}
    daily_trend: List[MoodTrendDay]
    streak: int


class WeatherForecastDay(BaseModel):
    date: str
    weather_icon: Optional[str]
    mood_score: Optional[float]


class WeeklyWeatherForecast(BaseModel):
    days: List[WeatherForecastDay]
    sunny_count: int
    message: str


class NationalWeather(BaseModel):
    weather_icon: str
    weather_label: str
    avg_score: float
    participant_count: int
