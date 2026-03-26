"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAdmin } from "@/hooks/useAdmin";
import { getUserRecommendations, getUserChats } from "@/lib/admin-api";
import { Button } from "@/components/ui/button";
import type { ChatMessage } from "@/types/chatbot";
import { useSeason } from "@/hooks/useSeason";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;
  const { isAdmin, loading: authLoading } = useAdmin();
  const { characterName } = useSeason();

  const [tab, setTab] = useState<"recommendations" | "chats">("recommendations");
  const [recommendations, setRecommendations] = useState<Record<string, unknown>[]>([]);
  const [chats, setChats] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.replace("/");
    }
  }, [isAdmin, authLoading, router]);

  useEffect(() => {
    if (!isAdmin || !sessionId) return;

    async function fetchData() {
      try {
        const [recs, chatData] = await Promise.all([
          getUserRecommendations(sessionId),
          getUserChats(sessionId),
        ]);
        setRecommendations(recs as Record<string, unknown>[]);
        setChats(chatData);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [isAdmin, sessionId]);

  if (authLoading || !isAdmin) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          ← 돌아가기
        </Button>
        <h1 className="text-xl font-bold text-foreground">사용자 상세</h1>
        <span className="text-xs text-muted-foreground font-mono">{sessionId.slice(0, 8)}...</span>
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        <button
          onClick={() => setTab("recommendations")}
          className={`px-3 py-1.5 text-sm rounded-lg transition ${
            tab === "recommendations"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          추천 기록 ({recommendations.length})
        </button>
        <button
          onClick={() => setTab("chats")}
          className={`px-3 py-1.5 text-sm rounded-lg transition ${
            tab === "chats"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          채팅 기록 ({chats.length})
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">불러오는 중...</p>
      ) : tab === "recommendations" ? (
        <div className="space-y-3">
          {recommendations.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">추천 기록이 없습니다.</p>
          ) : (
            recommendations.map((rec, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-4 text-sm space-y-1">
                <p><span className="font-medium">감정:</span> {String(rec.emotion ?? "-")}</p>
                <p><span className="font-medium">에너지:</span> {String(rec.energy_level ?? "-")}</p>
                <p><span className="font-medium">추천:</span> {String(rec.recommendation_title ?? "-")}</p>
                <p className="text-muted-foreground">{String(rec.comfort_message ?? "")}</p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {chats.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">채팅 기록이 없습니다.</p>
          ) : (
            chats.map((msg, i) => (
              <div
                key={i}
                className={`text-sm p-3 rounded-xl ${
                  msg.role === "user"
                    ? "bg-primary/10 ml-8"
                    : "bg-card border border-border mr-8"
                }`}
              >
                <p className="text-xs text-muted-foreground mb-1">
                  {msg.role === "user" ? "사용자" : characterName}
                </p>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
