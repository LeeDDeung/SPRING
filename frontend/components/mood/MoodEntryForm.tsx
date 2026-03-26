"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MoodSelector } from "./MoodSelector";
import { WeatherSelector } from "./WeatherSelector";

interface MoodEntryFormProps {
  onSubmit: (data: {
    mood: string;
    mood_score: number;
    energy_level: number;
    note?: string;
    weather_icon?: string;
  }) => Promise<void>;
  loading: boolean;
}

const ENERGY_LABELS = ["", "매우 낮음", "낮음", "보통", "높음", "매우 높음"];

export function MoodEntryForm({ onSubmit, loading }: MoodEntryFormProps) {
  const [mood, setMood] = useState("");
  const [moodScore, setMoodScore] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [note, setNote] = useState("");
  const [weatherIcon, setWeatherIcon] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleMoodChange = (m: string, score: number) => {
    setMood(m);
    setMoodScore(score);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood) {
      setError("기분을 선택해주세요.");
      return;
    }
    setError("");
    await onSubmit({
      mood,
      mood_score: moodScore,
      energy_level: energy,
      note: note.trim() || undefined,
      weather_icon: weatherIcon || undefined,
    });
    setMood("");
    setMoodScore(3);
    setEnergy(3);
    setNote("");
    setWeatherIcon(null);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl p-5 space-y-5"
    >
      <MoodSelector value={mood} onChange={handleMoodChange} />

      <WeatherSelector value={weatherIcon} onChange={(icon) => setWeatherIcon(icon)} />

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          에너지 레벨: <span className="text-primary">{ENERGY_LABELS[energy]}</span>
        </label>
        <input
          type="range"
          min={1}
          max={5}
          value={energy}
          onChange={(e) => setEnergy(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>낮음</span>
          <span>높음</span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">오늘의 한마디 (선택)</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="오늘 느낀 감정을 자유롭게 적어보세요..."
          rows={3}
          maxLength={1000}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <Button
        type="submit"
        disabled={loading || !mood}
        className="w-full rounded-full py-5 text-base"
        size="lg"
      >
        {loading ? "기록 중..." : "오늘의 기분 기록하기"}
      </Button>
    </motion.form>
  );
}
