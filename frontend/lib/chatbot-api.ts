import type { ChatMessage, ChatResponse } from "@/types/chatbot";
import { apiFetch } from "./api";

export async function sendChatMessage(message: string, season: string = "spring"): Promise<ChatResponse> {
  return apiFetch("/chatbot/messages", {
    method: "POST",
    body: JSON.stringify({ message, season }),
  });
}

export async function getChatHistory(limit: number = 50): Promise<ChatMessage[]> {
  return apiFetch(`/chatbot/messages?limit=${limit}`);
}
