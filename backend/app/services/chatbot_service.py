import uuid
from datetime import datetime, timezone

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.repositories.chat_repository import get_chat_history, save_message
from app.schemas.chatbot import ChatResponse
from app.services.chatbot_prompt_service import get_chatbot_system_prompt
from app.services.openai_service import call_openai


async def process_chat_message(
    db: AsyncSession, session_id: uuid.UUID, user_message: str, season: str = "spring"
) -> ChatResponse:
    """사용자 메시지를 처리하고 AI 응답을 반환한다. 세션별 대화 히스토리 완전 격리."""

    # 1. 사용자 메시지 저장
    await save_message(db, session_id, "user", user_message)

    # 2. 해당 세션의 대화 히스토리만 로드 (최근 20개)
    history = await get_chat_history(db, session_id, limit=20)

    # 3. OpenAI 메시지 형식으로 변환
    messages = [{"role": msg.role, "content": msg.content} for msg in history]

    # 4. OpenAI 호출 (세션별 독립적)
    logger.info("Chatbot call for session=%s, history_len=%d", session_id, len(messages))
    system_prompt = get_chatbot_system_prompt(season)
    reply = await call_openai(
        system_prompt=system_prompt,
        user_prompt="",
        temperature=0.8,
        messages=messages,
    )

    # 5. AI 응답 저장
    await save_message(db, session_id, "assistant", reply)

    return ChatResponse(reply=reply, timestamp=datetime.now(timezone.utc))
