import uuid
from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


class AdminVerifyRequest(BaseModel):
    code: str = Field(..., min_length=1, max_length=100)


class AdminVerifyResponse(BaseModel):
    token: str
    expires_at: datetime


class UserSummary(BaseModel):
    session_id: uuid.UUID
    nickname: str
    created_at: datetime
    last_active_at: Optional[datetime]
    recommendation_count: int = 0
    chat_count: int = 0

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_users: int
    today_active_users: int
    total_recommendations: int
    total_chats: int
