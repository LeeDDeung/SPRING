from datetime import date, datetime
from typing import Optional, List

from pydantic import BaseModel, Field


class CapsuleCreate(BaseModel):
    current_mood: str = Field(..., min_length=1, max_length=50)
    letter_content: str = Field(..., min_length=1, max_length=2000)
    open_date: date = Field(..., description="개봉 예정일 (최소 7일 후)")


class CapsuleResponse(BaseModel):
    id: int
    current_mood: str
    letter_content: str
    ai_encouragement: str
    open_date: date
    is_opened: bool
    ai_reflection: Optional[str]
    created_at: datetime
    opened_at: Optional[datetime]


class CapsuleListItem(BaseModel):
    id: int
    current_mood: str
    open_date: date
    is_opened: bool
    can_open: bool
    created_at: datetime


class CapsuleListResponse(BaseModel):
    capsules: List[CapsuleListItem]
    total: int
    openable_count: int
