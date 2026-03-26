import uuid
from typing import List

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models.chat_message import ChatMessage


async def get_chat_history(
    db: AsyncSession, session_id: uuid.UUID, limit: int = 20
) -> List[ChatMessage]:
    """세션별 최근 대화 히스토리를 조회한다."""
    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.desc())
        .limit(limit)
    )
    messages = list(result.scalars().all())
    messages.reverse()  # 시간순 정렬
    return messages


async def save_message(
    db: AsyncSession, session_id: uuid.UUID, role: str, content: str
) -> ChatMessage:
    """대화 메시지를 저장한다."""
    msg = ChatMessage(session_id=session_id, role=role, content=content)
    db.add(msg)
    await db.commit()
    await db.refresh(msg)
    return msg
