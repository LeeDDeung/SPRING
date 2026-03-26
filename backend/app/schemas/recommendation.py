from typing import Optional

from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    current_emotion: str = Field(..., min_length=1, max_length=100, description="현재 감정")
    energy_level: int = Field(..., ge=1, le=5, description="에너지 수준 (1~5)")
    social_preference: str = Field(
        ..., min_length=1, max_length=50, description="혼자/둘이/다수"
    )
    desired_vibe: str = Field(..., min_length=1, max_length=100, description="원하는 분위기")
    free_text: Optional[str] = Field(None, max_length=500, description="자유 입력")
    region: Optional[str] = Field(None, max_length=50, description="활동 지역 (예: 서울, 부산, 제주)")
    season: Optional[str] = Field(None, max_length=10, description="계절 (spring, summer, autumn, winter)")


class RecommendationResponse(BaseModel):
    recommendation_title: str
    recommended_activity: str
    place_style: str
    music_mood: str
    comfort_message: str
    action_tip: str
    emoji: str = ""
    color_mood: str = ""
