"use client";

import { useState, useEffect, useCallback } from "react";
import type { Session } from "@/types/session";
import { createSession, getSession } from "@/lib/session-api";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedId = localStorage.getItem("session_id");
    if (savedId) {
      getSession(savedId)
        .then(setSession)
        .catch(() => {
          localStorage.removeItem("session_id");
          localStorage.removeItem("nickname");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const startSession = useCallback(async (nickname: string) => {
    const newSession = await createSession(nickname);
    localStorage.setItem("session_id", newSession.id);
    localStorage.setItem("nickname", newSession.nickname);
    setSession(newSession);
    return newSession;
  }, []);

  const endSession = useCallback(() => {
    localStorage.removeItem("session_id");
    localStorage.removeItem("nickname");
    setSession(null);
  }, []);

  return { session, loading, startSession, endSession };
}
