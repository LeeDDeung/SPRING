import type { RecommendationRequest, RecommendationResponse } from "@/types/recommendation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001/api/v1";

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
}

function getSessionId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("session_id");
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const sessionId = getSessionId();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  // Prefer JWT auth, fall back to legacy session_id
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else if (sessionId) {
    headers["X-Session-ID"] = sessionId;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "알 수 없는 오류가 발생했습니다." }));
    throw new Error(error.detail || `서버 오류 (${response.status})`);
  }

  return response.json();
}

export async function createRecommendation(
  data: RecommendationRequest
): Promise<RecommendationResponse> {
  return apiFetch("/recommendations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export { apiFetch, API_BASE_URL };
