"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MoodSelector } from "@/components/mood/MoodSelector";
import { createCapsule } from "@/lib/capsule-api";

interface Props {
  onCreated: () => void;
}

export function CapsuleWriter({ onCreated }: Props) {
  const [mood, setMood] = useState("");
  const [letter, setLetter] = useState("");
  const [openDate, setOpenDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sealed, setSealed] = useState(false);

  const minDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood) { setError("현재 감정을 선택해주세요."); return; }
    if (!letter.trim()) { setError("편지를 작성해주세요."); return; }
    if (!openDate) { setError("개봉일을 선택해주세요."); return; }
    setError("");
    setLoading(true);

    try {
      await createCapsule({ current_mood: mood, letter_content: letter, open_date: openDate });
      setSealed(true);
      setTimeout(() => {
        setSealed(false);
        setMood("");
        setLetter("");
        setOpenDate("");
        onCreated();
      }, 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  if (sealed) {
    return (
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 0.8, 1.1, 0.9, 1], rotate: [0, -5, 5, -3, 0] }}
        transition={{ duration: 1.5 }}
        className="flex flex-col items-center justify-center py-16 gap-4"
      >
        <motion.span
          className="text-6xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 1, repeat: 1 }}
        >
          🍾
        </motion.span>
        <p className="text-lg font-bold text-primary">타임캡슐이 봉인되었어요!</p>
        <p className="text-sm text-muted-foreground">미래의 당신이 열어볼 거예요</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl p-5 space-y-5"
    >
      <div className="text-center">
        <span className="text-3xl">💌</span>
        <h3 className="text-lg font-bold mt-2">미래의 나에게 편지 쓰기</h3>
        <p className="text-xs text-muted-foreground mt-1">
          지금의 감정을 담아 미래의 나에게 보내보세요
        </p>
      </div>

      <MoodSelector value={mood} onChange={(m) => setMood(m)} />

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">편지 내용</label>
        <textarea
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
          placeholder="미래의 나에게 하고 싶은 말을 자유롭게 적어보세요..."
          rows={6}
          maxLength={2000}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
        <p className="text-[10px] text-muted-foreground text-right">{letter.length}/2000</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">개봉 예정일</label>
        <input
          type="date"
          value={openDate}
          onChange={(e) => setOpenDate(e.target.value)}
          min={minDate}
          max={maxDate}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
        <p className="text-[10px] text-muted-foreground">최소 7일 후 ~ 최대 1년 후</p>
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full rounded-full py-5 text-base" size="lg">
        {loading ? "봉인 중..." : "타임캡슐 봉인하기 🔒"}
      </Button>
    </motion.form>
  );
}
