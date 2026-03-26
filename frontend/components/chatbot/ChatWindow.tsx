"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/types/chatbot";
import { ChatBubble } from "./ChatBubble";
import { TypingIndicator } from "./TypingIndicator";
import { useSeason } from "@/hooks/useSeason";

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const { characterName, characterEmoji } = useSeason();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground space-y-3 py-12">
          <span className="text-4xl">{characterEmoji}</span>
          <p className="text-sm">
            안녕하세요, 저는 <span className="text-primary font-medium">{characterName}</span>예요.
            <br />
            오늘 기분이 어떠신가요? 편하게 이야기해 주세요.
          </p>
        </div>
      )}
      {messages.map((msg, i) => (
        <ChatBubble key={i} message={msg} />
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
