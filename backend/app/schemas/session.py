import uuid
from datetime import datetime

from pydantic import BaseModel, Field


class CreateSessionRequest(BaseModel):
    nickname: str = Field(
        ..., min_length=2, max_length=15, pattern=r"^[a-zA-Z0-9가-힣_]+$",
        description="닉네임 (2~15자, 한글/영문/숫자/밑줄)"
    )


class SessionResponse(BaseModel):
    id: uuid.UUID
    nickname: str
    created_at: datetime

    class Config:
        from_attributes = True
