"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiFetch } from "@/lib/api";

interface ForecastDay {
  date: string;
  weather_icon: string | null;
  mood_score: number | null;
}

interface WeeklyForecast {
  days: ForecastDay[];
  sunny_count: number;
  message: string;
}

const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

export function WeatherForecast() {
  const [forecast, setForecast] = useState<WeeklyForecast | null>(null);

  useEffect(() => {
    apiFetch<WeeklyForecast>("/mood/weekly-forecast")
      .then(setForecast)
      .catch(() => {});
  }, []);

  if (!forecast) return null;

  return (
    <Card className="border-primary/10">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          🌤️ 주간 마음 날씨 예보
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between gap-1">
          {forecast.days.map((day, i) => {
            const d = new Date(day.date);
            const dayLabel = DAY_LABELS[d.getDay()];
            const dateNum = d.getDate();
            return (
              <motion.div
                key={day.date}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col items-center gap-1 flex-1"
              >
                <span className="text-[10px] text-muted-foreground">{dayLabel}</span>
                <span className="text-lg">{day.weather_icon || "—"}</span>
                <span className="text-[10px] text-muted-foreground">{dateNum}</span>
              </motion.div>
            );
          })}
        </div>
        <p className="text-xs text-center text-muted-foreground">{forecast.message}</p>
      </CardContent>
    </Card>
  );
}
