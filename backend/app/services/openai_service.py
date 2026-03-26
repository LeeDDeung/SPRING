from typing import List, Optional

from openai import APIError, APITimeoutError, AsyncOpenAI, RateLimitError

from app.core.config import settings
from app.core.logging import logger

client = AsyncOpenAI(api_key=settings.openai_api_key, timeout=30.0)


async def call_openai(
    system_prompt: str,
    user_prompt: str,
    temperature: float = 0.8,
    messages: Optional[List[dict]] = None,
) -> str:
    """OpenAI API를 호출하고 응답 텍스트를 반환한다.
    messages가 제공되면 챗봇 모드로 동작 (system + messages).
    """
    logger.info("Calling OpenAI model=%s, temp=%.1f", settings.openai_model, temperature)

    if messages:
        # 챗봇 모드: system + 대화 히스토리
        all_messages = [{"role": "system", "content": system_prompt}] + messages
        response_format = None
    else:
        # 추천 모드: system + user
        all_messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ]
        response_format = {"type": "json_object"}

    for attempt in range(2):
        try:
            kwargs = dict(
                model=settings.openai_model,
                messages=all_messages,
                temperature=temperature,
                max_tokens=1024,
            )
            if response_format:
                kwargs["response_format"] = response_format

            response = await client.chat.completions.create(**kwargs)
            content = response.choices[0].message.content
            logger.info("OpenAI response received, length=%d", len(content or ""))
            return content or ""

        except APITimeoutError:
            if attempt == 0:
                logger.warning("OpenAI timeout, retrying...")
                continue
            logger.error("OpenAI timeout after retry")
            raise ValueError("AI 응답 시간이 초과되었습니다. 잠시 후 다시 시도해주세요.")
        except RateLimitError:
            logger.error("OpenAI rate limit hit")
            raise ValueError("요청이 너무 많습니다. 잠시 후 다시 시도해주세요.")
        except APIError as e:
            logger.error("OpenAI API error: %s", e)
            if attempt == 0:
                continue
            raise ValueError("AI 서비스에 일시적인 문제가 발생했습니다.")

    return ""
