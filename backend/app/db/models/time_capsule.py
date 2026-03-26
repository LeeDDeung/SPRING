from __future__ import annotations

import uuid
from datetime import datetime, date
from typing import Optional

from sqlalchemy import BigInteger, Boolean, Date, DateTime, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class TimeCapsule(Base):
    __tablename__ = "time_capsules"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("user_sessions.id"), nullable=False, index=True
    )
    current_mood: Mapped[str] = mapped_column(String(50), nullable=False)
    letter_content: Mapped[str] = mapped_column(Text, nullable=False)
    ai_encouragement: Mapped[str] = mapped_column(Text, nullable=False)
    open_date: Mapped[date] = mapped_column(Date, nullable=False)
    is_opened: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    ai_reflection: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    opened_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
