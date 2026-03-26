from datetime import datetime

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000, description="사용자 메시지")
    season: str = Field(default="spring", max_length=10, description="현재 계절 테마")


class ChatResponse(BaseModel):
    reply: str
    timestamp: datetime


class ChatMessageOut(BaseModel):
    role: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True
