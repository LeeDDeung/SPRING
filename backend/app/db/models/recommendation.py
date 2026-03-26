from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional

from sqlalchemy import BigInteger, DateTime, ForeignKey, Integer, Text, func
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class RecommendationRequest(Base):
    __tablename__ = "recommendation_requests"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    session_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("user_sessions.id"), nullable=True
    )
    current_emotion: Mapped[str] = mapped_column(nullable=False)
    energy_level: Mapped[int] = mapped_column(Integer, nullable=False)
    social_preference: Mapped[str] = mapped_column(nullable=False)
    desired_vibe: Mapped[str] = mapped_column(nullable=False)
    free_text: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    result: Mapped[Optional[RecommendationResult]] = relationship(back_populates="request")


class RecommendationResult(Base):
    __tablename__ = "recommendation_results"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    request_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("recommendation_requests.id"), nullable=False
    )
    recommendation_title: Mapped[str] = mapped_column(nullable=False)
    recommended_activity: Mapped[str] = mapped_column(Text, nullable=False)
    place_style: Mapped[str] = mapped_column(Text, nullable=False)
    music_mood: Mapped[str] = mapped_column(Text, nullable=False)
    comfort_message: Mapped[str] = mapped_column(Text, nullable=False)
    action_tip: Mapped[str] = mapped_column(Text, nullable=False)
    raw_response_json: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    model_name: Mapped[Optional[str]] = mapped_column(nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    request: Mapped[RecommendationRequest] = relationship(back_populates="result")
