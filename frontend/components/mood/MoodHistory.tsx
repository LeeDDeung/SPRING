"use client";

import { motion } from "framer-motion";
import type { MoodEntry } from "@/types/mood";

const MOOD_EMOJI: Record<string, string> = {
  행복: "😊",
  평온: "😌",
  보통: "😐",
  우울: "😔",
  힘듦: "😢",
};

interface MoodHistoryProps {
  entries: MoodEntry[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
    weekday: "short",
  });
}

function formatTime(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MoodHistory({ entries }: MoodHistoryProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        아직 기록이 없어요. 오늘의 기분을 기록해보세요!
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry, i) => (
        <motion.div
          key={entry.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-card border border-border rounded-xl p-4 flex items-start gap-3"
        >
          <span className="text-2xl mt-0.5">
            {MOOD_EMOJI[entry.mood] || "🌸"}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                {entry.mood}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {formatDate(entry.created_at)} {formatTime(entry.created_at)}
              </span>
            </div>
            <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
              <span>기분 {entry.mood_score}/5</span>
              <span>에너지 {entry.energy_level}/5</span>
            </div>
            {entry.note && (
              <p className="mt-2 text-sm text-foreground/80 whitespace-pre-wrap">
                {entry.note}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
