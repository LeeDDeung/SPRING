from app.schemas.recommendation import RecommendationRequest

SEASON_CONFIG = {
    "spring": {
        "name": "봄",
        "keywords": "벚꽃, 새싹, 봄바람, 따뜻한 햇살, 카페 테라스, 산책로, 꽃향기, 봄비, 개나리, 진달래",
        "color_options": "연핑크, 라이트그린, 하늘색, 크림옐로우, 라벤더",
        "vibe": "따뜻하고 부드러운 봄 감성",
    },
    "summer": {
        "name": "여름",
        "keywords": "바다, 수박, 소나기, 시원한 바람, 해변, 빙수, 여름밤, 파도, 매미소리, 계곡, 선풍기",
        "color_options": "오션블루, 라임그린, 선셋오렌지, 민트, 스카이블루",
        "vibe": "활기차고 시원한 여름 감성",
    },
    "autumn": {
        "name": "가을",
        "keywords": "단풍, 낙엽, 코스모스, 독서, 카페, 따뜻한 차, 가을바람, 하늘, 밤, 고구마, 감",
        "color_options": "단풍오렌지, 브라운, 딥레드, 머스타드, 버건디",
        "vibe": "차분하고 성숙한 가을 감성",
    },
    "winter": {
        "name": "겨울",
        "keywords": "눈, 벽난로, 핫초코, 따뜻한 이불, 겨울밤, 크리스마스, 니트, 붕어빵, 군고구마, 온천",
        "color_options": "아이스블루, 실버, 스노우화이트, 민트그레이, 로즈골드",
        "vibe": "포근하고 따뜻한 겨울 감성",
    },
}


def _build_base_prompt(season: str = "spring") -> str:
    cfg = SEASON_CONFIG.get(season, SEASON_CONFIG["spring"])
    return f"""You are a {cfg['name']} mood recommendation assistant who helps people feel the warmth and healing of {cfg['name']}.
Given the user's emotional state and preferences, generate a helpful, warm, and practical {cfg['name']}-themed recommendation.

Rules:
1. Output must be valid JSON only.
2. Keep tone emotionally warm but not exaggerated.
3. Do not provide medical advice or diagnosis.
4. Recommendations must be realistic, simple, and actionable.
5. Reflect {cfg['name']} seasonal mood with keywords like: {cfg['keywords']}.
6. All values must be in Korean.
8. If a region is provided, tailor recommended_activity and place_style to real, well-known places, landmarks, parks, cafes, or streets in that specific region. Be specific (e.g. mention actual neighborhood names, famous spots).
7. Return exactly these keys:
   - recommendation_title: 8~15자, 감성적이면서 행동을 유도하는 제목
   - recommended_activity: 2~3문장, 구체적인 활동 설명
   - place_style: 1~2문장, 어울리는 장소 분위기
   - music_mood: 1문장, 어울리는 음악 분위기
   - comfort_message: 1~2문장, 따뜻하지만 과하지 않은 위로
   - action_tip: 1문장, 바로 실행 가능한 팁
   - emoji: 추천 내용을 대표하는 이모지 1개
   - color_mood: 추천 분위기에 어울리는 색상 키워드 1개 ({cfg['color_options']} 중 택1)

The overall vibe should be: {cfg['vibe']}."""


EMOTION_CONTEXT = {
    "negative": "The user is feeling down. Focus on gentle comfort, low-energy activities, and healing. Be extra warm and empathetic.",
    "positive": "The user is feeling good. Suggest vibrant, exciting seasonal activities. Be cheerful and encouraging.",
    "neutral": "The user is in a calm state. Suggest balanced activities that enhance their peaceful mood.",
}

NEGATIVE_EMOTIONS = {"무기력", "우울", "불안", "지침", "외로움"}
POSITIVE_EMOTIONS = {"설렘", "행복", "평온"}


def get_emotion_category(emotion: str) -> str:
    if emotion in NEGATIVE_EMOTIONS:
        return "negative"
    if emotion in POSITIVE_EMOTIONS:
        return "positive"
    return "neutral"


def build_system_prompt(emotion: str, season: str = "spring") -> str:
    category = get_emotion_category(emotion)
    context = EMOTION_CONTEXT[category]
    base = _build_base_prompt(season)
    return f"{base}\n\nEmotional context: {context}"


def build_user_prompt(request: RecommendationRequest) -> str:
    season = request.season or "spring"
    season_name = SEASON_CONFIG.get(season, SEASON_CONFIG["spring"])["name"]
    parts = [
        f"User emotion: {request.current_emotion}",
        f"Energy level: {request.energy_level}/5",
        f"Social preference: {request.social_preference}",
        f"Desired vibe: {request.desired_vibe}",
    ]
    if request.region:
        parts.append(f"Region/Area: {request.region}")
    if request.free_text:
        parts.append(f"Additional note: {request.free_text}")
    parts.append(f"\nGenerate a {season_name} recommendation.")
    return "\n".join(parts)
