import uuid
from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.logging import logger
from app.db.models.recommendation import RecommendationRequest, RecommendationResult
from app.schemas.recommendation import (
    RecommendationRequest as RecommendationRequestSchema,
    RecommendationResponse,
)


async def save_recommendation(
    db: AsyncSession,
    request_data: RecommendationRequestSchema,
    result_data: RecommendationResponse,
    raw_json: Optional[dict] = None,
    session_id: Optional[uuid.UUID] = None,
) -> None:
    """추천 요청과 결과를 DB에 저장한다."""
    try:
        db_request = RecommendationRequest(
            session_id=session_id,
            current_emotion=request_data.current_emotion,
            energy_level=request_data.energy_level,
            social_preference=request_data.social_preference,
            desired_vibe=request_data.desired_vibe,
            free_text=request_data.free_text,
        )
        db.add(db_request)
        await db.flush()

        db_result = RecommendationResult(
            request_id=db_request.id,
            recommendation_title=result_data.recommendation_title,
            recommended_activity=result_data.recommended_activity,
            place_style=result_data.place_style,
            music_mood=result_data.music_mood,
            comfort_message=result_data.comfort_message,
            action_tip=result_data.action_tip,
            raw_response_json=raw_json,
            model_name=settings.openai_model,
        )
        db.add(db_result)
        await db.commit()
        logger.info("Recommendation saved, request_id=%d", db_request.id)
    except Exception as e:
        await db.rollback()
        logger.error("Failed to save recommendation: %s", e)
