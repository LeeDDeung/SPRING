import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.db.session import get_db
from app.api.deps import get_session_id_from_auth_or_header
from app.schemas.capsule import CapsuleCreate, CapsuleResponse, CapsuleListResponse
from app.services.capsule_service import create_capsule, get_capsule_list, open_capsule

router = APIRouter(prefix="/capsule")


@router.post("", response_model=CapsuleResponse, status_code=201)
async def create(
    body: CapsuleCreate,
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    try:
        return await create_capsule(db, session_id, body)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error("Capsule create error: %s", e)
        raise HTTPException(status_code=500, detail="타임캡슐 생성 중 오류가 발생했습니다.")


@router.get("", response_model=CapsuleListResponse)
async def list_capsules(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    return await get_capsule_list(db, session_id)


@router.post("/{capsule_id}/open", response_model=CapsuleResponse)
async def open(
    capsule_id: int,
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    try:
        return await open_capsule(db, session_id, capsule_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error("Capsule open error: %s", e)
        raise HTTPException(status_code=500, detail="캡슐 개봉 중 오류가 발생했습니다.")
