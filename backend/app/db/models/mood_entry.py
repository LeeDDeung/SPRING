from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional

from sqlalchemy import BigInteger, DateTime, Float, ForeignKey, Integer, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class MoodEntry(Base):
    __tablename__ = "mood_entries"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("user_sessions.id"), nullable=False, index=True
    )
    mood: Mapped[str] = mapped_column(String(50), nullable=False)  # 감정 키워드
    mood_score: Mapped[int] = mapped_column(Integer, nullable=False)  # 1~5 (1=매우나쁨, 5=매우좋음)
    energy_level: Mapped[int] = mapped_column(Integer, nullable=False)  # 1~5
    note: Mapped[Optional[str]] = mapped_column(Text, nullable=True)  # 자유 메모
    weather_icon: Mapped[Optional[str]] = mapped_column(String(10), nullable=True)  # 마음 날씨 아이콘
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
