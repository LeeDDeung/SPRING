import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.api.deps import get_session_id_from_auth_or_header
from app.services.achievement_service import get_achievements, check_and_unlock

router = APIRouter(prefix="/achievements")


@router.get("")
async def list_achievements(
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    return await get_achievements(db, session_id)


@router.post("/check")
async def check_achievement(
    trigger: str,
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    db: AsyncSession = Depends(get_db),
):
    result = await check_and_unlock(db, session_id, trigger)
    return {"unlocked": result}
