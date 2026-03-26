"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const PRESETS = [
  { minutes: 1, label: "1분" },
  { minutes: 3, label: "3분" },
  { minutes: 5, label: "5분" },
];

export function MeditationTimer() {
  const [duration, setDuration] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [active, setActive] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active || remaining <= 0) return;

    timerRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setActive(false);
          setCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active, remaining]);

  const handleStart = (minutes: number) => {
    setDuration(minutes);
    setRemaining(minutes * 60);
    setActive(true);
    setCompleted(false);
  };

  const progress = duration ? 1 - remaining / (duration * 60) : 0;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-4 py-8"
      >
        <motion.span
          className="text-5xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: 2 }}
        >
          🧘
        </motion.span>
        <p className="text-lg font-bold text-primary">명상 완료!</p>
        <p className="text-sm text-muted-foreground">마음이 조금 더 평온해졌기를 바라요</p>
        <Button onClick={() => { setCompleted(false); setDuration(null); }} variant="outline" className="rounded-full">
          다시 하기
        </Button>
      </motion.div>
    );
  }

  if (!active || !duration) {
    return (
      <div className="flex flex-col items-center gap-4 py-8">
        <span className="text-4xl">🧘</span>
        <p className="text-sm text-muted-foreground">잠시 눈을 감고 명상해볼까요?</p>
        <div className="flex gap-3">
          {PRESETS.map((p) => (
            <Button
              key={p.minutes}
              onClick={() => handleStart(p.minutes)}
              variant="outline"
              className="rounded-full"
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="relative flex items-center justify-center w-48 h-48">
        <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted/30" />
          <motion.circle
            cx="50" cy="50" r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-primary"
            strokeDasharray="289"
            strokeDashoffset={289 * (1 - progress)}
            strokeLinecap="round"
          />
        </svg>
        <div className="text-center">
          <p className="text-3xl font-bold text-foreground font-mono">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </p>
          <p className="text-xs text-muted-foreground mt-1">호흡에 집중하세요</p>
        </div>
      </div>

      <Button onClick={() => { setActive(false); setDuration(null); }} variant="ghost" size="sm" className="rounded-full">
        중단하기
      </Button>
    </div>
  );
}
