from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.db.session import get_db
from app.api.deps import get_current_user
from app.db.models.user import User
from app.schemas.auth import (
    AuthResponse,
    GoogleLoginRequest,
    LoginRequest,
    RegisterRequest,
    UpdateProfileRequest,
    UserInfo,
)
from app.services.auth_service import (
    authenticate_user,
    create_access_token,
    google_login_or_register,
    register_user,
)

router = APIRouter(prefix="/auth")


@router.post("/register", response_model=AuthResponse, status_code=201)
async def register(request: RegisterRequest, db: AsyncSession = Depends(get_db)):
    try:
        user = await register_user(db, request.email, request.password, request.nickname)
    except ValueError as e:
        raise HTTPException(status_code=409, detail=str(e))
    except Exception as e:
        logger.error("Registration error: %s", e)
        raise HTTPException(status_code=500, detail="회원가입 중 오류가 발생했습니다.")

    token = create_access_token(user.id, str(user.session_id))
    return AuthResponse(
        access_token=token,
        user=UserInfo(
            id=user.id,
            email=user.email,
            nickname=user.nickname,
            session_id=str(user.session_id),
            is_admin=user.is_admin,
            created_at=user.created_at,
        ),
    )


@router.post("/login", response_model=AuthResponse)
async def login(request: LoginRequest, db: AsyncSession = Depends(get_db)):
    try:
        user = await authenticate_user(db, request.email, request.password)
    except ValueError as e:
        raise HTTPException(status_code=401, detail=str(e))
    except Exception as e:
        logger.error("Login error: %s", e)
        raise HTTPException(status_code=500, detail="로그인 중 오류가 발생했습니다.")

    token = create_access_token(user.id, str(user.session_id))
    return AuthResponse(
        access_token=token,
        user=UserInfo(
            id=user.id,
            email=user.email,
            nickname=user.nickname,
            session_id=str(user.session_id),
            is_admin=user.is_admin,
            created_at=user.created_at,
        ),
    )


@router.post("/google", response_model=AuthResponse)
async def google_login(request: GoogleLoginRequest, db: AsyncSession = Depends(get_db)):
    try:
        user = await google_login_or_register(db, request.id_token)
    except ValueError as e:
        raise HTTPException(status_code=401, detail=str(e))
    except Exception as e:
        logger.error("Google login error: %s", e)
        raise HTTPException(status_code=500, detail="Google 로그인 중 오류가 발생했습니다.")

    token = create_access_token(user.id, str(user.session_id))
    return AuthResponse(
        access_token=token,
        user=UserInfo(
            id=user.id,
            email=user.email,
            nickname=user.nickname,
            session_id=str(user.session_id),
            is_admin=user.is_admin,
            created_at=user.created_at,
        ),
    )


@router.get("/me", response_model=UserInfo)
async def get_me(user: User = Depends(get_current_user)):
    return UserInfo(
        id=user.id,
        email=user.email,
        nickname=user.nickname,
        session_id=str(user.session_id),
        is_admin=user.is_admin,
        created_at=user.created_at,
    )


@router.put("/me", response_model=UserInfo)
async def update_me(
    request: UpdateProfileRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if request.nickname is not None:
        user.nickname = request.nickname
    await db.commit()
    await db.refresh(user)
    return UserInfo(
        id=user.id,
        email=user.email,
        nickname=user.nickname,
        session_id=str(user.session_id),
        is_admin=user.is_admin,
        created_at=user.created_at,
    )
