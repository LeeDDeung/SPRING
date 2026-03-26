"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { MoodEntryForm } from "@/components/mood/MoodEntryForm";
import { MoodHistory } from "@/components/mood/MoodHistory";
import { WeeklyReport } from "@/components/mood/WeeklyReport";
import { WeatherForecast } from "@/components/mood/WeatherForecast";
import { createMoodEntry, getMoodHistory, getWeeklyReport } from "@/lib/mood-api";
import type { MoodEntry } from "@/types/mood";
import type { MoodWeeklyReport } from "@/types/mood";

export default function DiaryPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<"write" | "history" | "report">("write");
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [report, setReport] = useState<MoodWeeklyReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMoodHistory();
      setEntries(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  const loadReport = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getWeeklyReport();
      setReport(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    if (tab === "history") loadHistory();
    if (tab === "report") loadReport();
  }, [user, tab, loadHistory, loadReport]);

  const handleSubmit = async (data: {
    mood: string;
    mood_score: number;
    energy_level: number;
    note?: string;
    weather_icon?: string;
  }) => {
    setSubmitLoading(true);
    try {
      await createMoodEntry(data);
      setTab("history");
      await loadHistory();
    } finally {
      setSubmitLoading(false);
    }
  };

  if (authLoading || !user) return null;

  const tabs = [
    { key: "write" as const, label: "기록하기" },
    { key: "history" as const, label: "히스토리" },
    { key: "report" as const, label: "주간 리포트" },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-foreground">감정 다이어리</h2>
        <p className="text-sm text-muted-foreground mt-1">
          매일의 감정을 기록하고 나를 이해해보세요
        </p>
      </motion.div>

      <div className="flex bg-muted rounded-xl p-1 gap-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              tab === t.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "write" && (
        <MoodEntryForm onSubmit={handleSubmit} loading={submitLoading} />
      )}

      {tab === "history" && (
        loading ? (
          <p className="text-sm text-muted-foreground text-center py-8">불러오는 중...</p>
        ) : (
          <MoodHistory entries={entries} />
        )
      )}

      {tab === "report" && (
        loading ? (
          <p className="text-sm text-muted-foreground text-center py-8">불러오는 중...</p>
        ) : report ? (
          <div className="space-y-4">
            <WeatherForecast />
            <WeeklyReport report={report} />
          </div>
        ) : null
      )}
    </div>
  );
}
