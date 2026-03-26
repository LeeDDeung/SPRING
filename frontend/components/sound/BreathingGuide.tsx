"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

type Phase = "inhale" | "hold" | "exhale" | "rest";

const PHASES: { phase: Phase; duration: number; label: string }[] = [
  { phase: "inhale", duration: 4, label: "들숨" },
  { phase: "hold", duration: 4, label: "참기" },
  { phase: "exhale", duration: 4, label: "날숨" },
  { phase: "rest", duration: 4, label: "쉬기" },
];

interface Props {
  onComplete?: () => void;
}

export function BreathingGuide({ onComplete }: Props) {
  const [active, setActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalCycles = 3;
  const currentPhase = PHASES[phaseIdx];

  useEffect(() => {
    if (!active) return;

    timerRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev + 1 >= currentPhase.duration) {
          const nextIdx = (phaseIdx + 1) % PHASES.length;
          if (nextIdx === 0) {
            const newCycles = cycles + 1;
            if (newCycles >= totalCycles) {
              setActive(false);
              onComplete?.();
              return 0;
            }
            setCycles(newCycles);
          }
          setPhaseIdx(nextIdx);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active, phaseIdx, cycles, currentPhase.duration, onComplete]);

  const scaleValue =
    currentPhase.phase === "inhale" ? 1.4 :
    currentPhase.phase === "exhale" ? 0.8 : 1.1;

  const handleStart = () => {
    setActive(true);
    setPhaseIdx(0);
    setCycles(0);
    setSeconds(0);
  };

  if (!active) {
    return (
      <div className="flex flex-col items-center gap-4 py-8">
        <span className="text-4xl">🫁</span>
        <p className="text-sm text-muted-foreground">4-4-4-4 호흡법으로 마음을 가다듬어볼까요?</p>
        <Button onClick={handleStart} variant="outline" className="rounded-full">
          호흡 시작하기
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="relative flex items-center justify-center w-48 h-48">
        {/* 배경 원 */}
        <div className="absolute w-full h-full rounded-full border-2 border-muted/30" />

        {/* 애니메이션 원 */}
        <motion.div
          className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center"
          animate={{ scale: scaleValue }}
          transition={{ duration: currentPhase.duration, ease: "easeInOut" }}
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{currentPhase.label}</p>
            <p className="text-lg text-muted-foreground">{currentPhase.duration - seconds}</p>
          </div>
        </motion.div>

        {/* 프로그레스 링 */}
        <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-primary/40"
            strokeDasharray={`${(seconds / currentPhase.duration) * 289} 289`}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <p className="text-xs text-muted-foreground">
        {cycles + 1} / {totalCycles} 사이클
      </p>

      <Button onClick={() => setActive(false)} variant="ghost" size="sm" className="rounded-full">
        중단하기
      </Button>
    </div>
  );
}
