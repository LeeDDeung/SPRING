import uuid
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.logging import logger
from app.db.session import get_db
from app.api.deps import get_session_id_from_auth_or_header
from app.repositories.chat_repository import get_chat_history
from app.schemas.chatbot import ChatMessageOut, ChatRequest, ChatResponse
from app.services.chatbot_service import process_chat_message

router = APIRouter(prefix="/chatbot")


@router.post("/messages", response_model=ChatResponse)
async def send_message(
    request: ChatRequest,
    db: AsyncSession = Depends(get_db),
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
):
    try:
        result = await process_chat_message(db, session_id, request.message, season=request.season)
        return result
    except ValueError as e:
        logger.error("Chatbot error: %s", e)
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        logger.error("Chatbot unexpected error: %s", e)
        raise HTTPException(status_code=500, detail="상담 중 오류가 발생했습니다.")


@router.get("/messages", response_model=List[ChatMessageOut])
async def get_messages(
    db: AsyncSession = Depends(get_db),
    session_id: uuid.UUID = Depends(get_session_id_from_auth_or_header),
    limit: int = 50,
):
    messages = await get_chat_history(db, session_id, limit=limit)
    return messages
