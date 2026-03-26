import uuid
from typing import Optional

from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.db.session import get_db
from app.api.deps import get_session_id_from_auth_or_header
from app.schemas.recommendation import RecommendationRequest, RecommendationResponse
from app.services.recommendation_service import generate_recommendation

router = APIRouter()


@router.post("/recommendations", response_model=RecommendationResponse)
async def create_recommendation(
    request: RecommendationRequest,
    db: AsyncSession = Depends(get_db),
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
):
    try:
        result = await generate_recommendation(request, db, session_id=session_id)
        return result
    except ValueError as e:
        logger.error("Parsing error: %s", e)
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        logger.error("Unexpected error: %s", e)
        raise HTTPException(status_code=500, detail="추천 생성 중 오류가 발생했습니다.")
