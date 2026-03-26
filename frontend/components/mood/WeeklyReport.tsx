"use client";

import { motion } from "framer-motion";
import type { MoodWeeklyReport } from "@/types/mood";

interface WeeklyReportProps {
  report: MoodWeeklyReport;
}

const SCORE_LABELS: Record<number, string> = {
  1: "힘든 한 주",
  2: "조금 힘들었어요",
  3: "무난한 한 주",
  4: "좋은 한 주",
  5: "최고의 한 주",
};

function getScoreLabel(score: number): string {
  const rounded = Math.round(score);
  return SCORE_LABELS[rounded] || "기록 없음";
}

function getScoreColor(score: number): string {
  if (score >= 4) return "text-green-500";
  if (score >= 3) return "text-yellow-500";
  return "text-orange-500";
}

export function WeeklyReport({ report }: WeeklyReportProps) {
  if (report.total_entries === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-5 text-center text-sm text-muted-foreground">
        이번 주 기록이 없어요. 첫 기분을 기록해보세요!
      </div>
    );
  }

  const maxCount = Math.max(...report.daily_trend.map((d) => d.count), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl p-5 space-y-5"
    >
      <div className="text-center">
        <p className="text-xs text-muted-foreground">
          {report.period_start} ~ {report.period_end}
        </p>
        <p className={`text-2xl font-bold mt-1 ${getScoreColor(report.avg_mood_score)}`}>
          {getScoreLabel(report.avg_mood_score)}
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <p className="text-xl font-bold text-foreground">{report.total_entries}</p>
          <p className="text-[11px] text-muted-foreground">총 기록</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-foreground">{report.avg_mood_score}</p>
          <p className="text-[11px] text-muted-foreground">평균 기분</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-primary">{report.streak}</p>
          <p className="text-[11px] text-muted-foreground">연속 기록</p>
        </div>
      </div>

      {/* 일별 트렌드 바 */}
      {report.daily_trend.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">일별 기록</p>
          <div className="flex items-end gap-1 h-20">
            {report.daily_trend.map((day) => {
              const height = (day.avg_score / 5) * 100;
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5 }}
                    className="w-full rounded-t-md bg-primary/60"
                    title={`${day.date}: ${day.avg_score}/5 (${day.count}회)`}
                  />
                  <span className="text-[9px] text-muted-foreground">
                    {new Date(day.date).getDate()}일
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 감정 분포 */}
      {Object.keys(report.mood_distribution).length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">감정 분포</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(report.mood_distribution)
              .sort(([, a], [, b]) => b - a)
              .map(([mood, count]) => (
                <span
                  key={mood}
                  className="bg-muted px-3 py-1.5 rounded-full text-xs font-medium"
                >
                  {mood} <span className="text-primary">{count}</span>
                </span>
              ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
