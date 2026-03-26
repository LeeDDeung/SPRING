import json
import uuid
from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.repositories.recommendation_repository import save_recommendation
from app.schemas.recommendation import RecommendationRequest, RecommendationResponse
from app.services.openai_service import call_openai
from app.services.prompt_service import build_system_prompt, build_user_prompt
from app.utils.parser import parse_recommendation


async def generate_recommendation(
    request: RecommendationRequest,
    db: Optional[AsyncSession] = None,
    session_id: Optional[uuid.UUID] = None,
) -> RecommendationResponse:
    """사용자 입력을 받아 OpenAI 추천을 생성하고 파싱된 결과를 반환한다."""
    season = request.season or "spring"
    system_prompt = build_system_prompt(request.current_emotion, season=season)
    user_prompt = build_user_prompt(request)
    temperature = get_temperature(request.current_emotion)
    raw_response = await call_openai(system_prompt, user_prompt, temperature=temperature)
    result = parse_recommendation(raw_response)

    # DB 저장 (실패해도 추천 결과는 반환)
    if db:
        try:
            raw_json = json.loads(raw_response)
        except json.JSONDecodeError:
            raw_json = None
        await save_recommendation(db, request, result, raw_json, session_id=session_id)
    else:
        logger.warning("No DB session provided, skipping save")

    return result


# 감정별 동적 temperature
NEGATIVE_EMOTIONS = {"무기력", "우울", "불안", "지침", "외로움"}
POSITIVE_EMOTIONS = {"설렘", "행복", "평온"}


def get_temperature(emotion: str) -> float:
    if emotion in NEGATIVE_EMOTIONS:
        return 0.7
    if emotion in POSITIVE_EMOTIONS:
        return 0.9
    return 0.8
