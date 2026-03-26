import json
import re

from app.core.logging import logger
from app.schemas.recommendation import RecommendationResponse

REQUIRED_KEYS = {
    "recommendation_title",
    "recommended_activity",
    "place_style",
    "music_mood",
    "comfort_message",
    "action_tip",
}

OPTIONAL_KEYS = {"emoji", "color_mood"}


def parse_recommendation(raw: str) -> RecommendationResponse:
    """OpenAI 응답 문자열을 RecommendationResponse로 파싱한다."""
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", raw)
        if match:
            data = json.loads(match.group())
        else:
            logger.error("Failed to parse recommendation JSON: %s", raw[:200])
            raise ValueError("AI 응답을 파싱할 수 없습니다.")

    missing = REQUIRED_KEYS - set(data.keys())
    if missing:
        logger.error("Missing keys in recommendation: %s", missing)
        raise ValueError(f"AI 응답에 필수 필드가 누락되었습니다: {missing}")

    result = {k: data[k] for k in REQUIRED_KEYS}
    # optional fields with defaults
    result["emoji"] = data.get("emoji", "🌸")
    result["color_mood"] = data.get("color_mood", "연핑크")

    return RecommendationResponse(**result)
