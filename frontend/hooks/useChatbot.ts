"use client";

import { useState, useCallback } from "react";
import type { ChatMessage } from "@/types/chatbot";
import { sendChatMessage, getChatHistory } from "@/lib/chatbot-api";
import { useSeason } from "@/hooks/useSeason";

export function useChatbot() {
  const { season } = useSeason();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      const history = await getChatHistory();
      setMessages(history);
    } catch {
      // 히스토리 로드 실패는 무시
    }
  }, []);

  const send = useCallback(async (message: string) => {
    setIsLoading(true);
    setError(null);

    // 낙관적 업데이트: 사용자 메시지 즉시 표시
    const userMsg: ChatMessage = {
      role: "user",
      content: message,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await sendChatMessage(message, season);
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: response.reply,
        created_at: response.timestamp,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
      // 실패한 사용자 메시지 제거
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { messages, isLoading, error, send, loadHistory };
}
