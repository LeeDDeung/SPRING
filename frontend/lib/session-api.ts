import type { Session } from "@/types/session";
import { apiFetch } from "./api";

export async function createSession(nickname: string): Promise<Session> {
  return apiFetch("/sessions", {
    method: "POST",
    body: JSON.stringify({ nickname }),
  });
}

export async function getSession(sessionId: string): Promise<Session> {
  return apiFetch(`/sessions/${sessionId}`);
}
