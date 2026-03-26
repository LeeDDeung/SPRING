"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useChatbot } from "@/hooks/useChatbot";
import { ChatWindow } from "@/components/chatbot/ChatWindow";
import { ChatInput } from "@/components/chatbot/ChatInput";

export default function ChatbotPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { messages, isLoading, error, send, loadHistory } = useChatbot();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user, loadHistory]);

  if (authLoading || !user) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-2xl mx-auto">
      <ChatWindow messages={messages} isLoading={isLoading} />
      {error && (
        <div className="px-4 py-2 text-xs text-destructive text-center bg-destructive/5">
          {error}
        </div>
      )}
      <div className="border-t border-border/50 bg-muted/30 px-4 py-2 text-center">
        <p className="text-[11px] text-muted-foreground leading-tight">
          본 서비스는 전문 의료 상담을 대체하지 않습니다. 심리적 어려움이 지속되면 전문가 상담을 권장합니다.
          <br />
          위기 시: 자살예방 상담전화{" "}
          <span className="font-medium">1393</span> | 정신건강 위기상담{" "}
          <span className="font-medium">1577-0199</span> | 생명의 전화{" "}
          <span className="font-medium">1588-9191</span>
        </p>
      </div>
      <ChatInput onSend={send} disabled={isLoading} />
    </div>
  );
}
