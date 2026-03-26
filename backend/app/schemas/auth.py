from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=255, description="이메일")
    password: str = Field(..., min_length=6, max_length=100, description="비밀번호 (6자 이상)")
    nickname: str = Field(
        ..., min_length=2, max_length=15, pattern=r"^[a-zA-Z0-9가-힣_]+$",
        description="닉네임 (2~15자)"
    )


class LoginRequest(BaseModel):
    email: str = Field(..., description="이메일")
    password: str = Field(..., description="비밀번호")


class GoogleLoginRequest(BaseModel):
    id_token: str = Field(..., description="Google ID Token (credential)")


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserInfo"


class UserInfo(BaseModel):
    id: int
    email: str
    nickname: str
    session_id: str
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


class UpdateProfileRequest(BaseModel):
    nickname: Optional[str] = Field(None, min_length=2, max_length=15, pattern=r"^[a-zA-Z0-9가-힣_]+$")
