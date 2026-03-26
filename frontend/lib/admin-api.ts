import type { AdminVerifyResponse, Stats, UserSummary } from "@/types/admin";
import type { ChatMessage } from "@/types/chatbot";
import { API_BASE_URL } from "./api";

function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

async function adminFetch<T>(path: string): Promise<T> {
  const token = getAdminToken();
  if (!token) throw new Error("관리자 인증이 필요합니다.");

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      "X-Admin-Token": token,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "오류" }));
    throw new Error(error.detail);
  }

  return response.json();
}

export async function verifyAdminCode(code: string): Promise<AdminVerifyResponse> {
  const response = await fetch(`${API_BASE_URL}/admin/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "인증 실패" }));
    throw new Error(error.detail);
  }

  return response.json();
}

export async function getUsers(): Promise<UserSummary[]> {
  return adminFetch("/admin/users");
}

export async function getStats(): Promise<Stats> {
  return adminFetch("/admin/stats");
}

export async function getUserRecommendations(sessionId: string): Promise<unknown[]> {
  return adminFetch(`/admin/users/${sessionId}/recommendations`);
}

export async function getUserChats(sessionId: string): Promise<ChatMessage[]> {
  return adminFetch(`/admin/users/${sessionId}/chats`);
}
