"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];

export function KonamiEasterEgg() {
  const [triggered, setTriggered] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KONAMI[indexRef.current]) {
        indexRef.current++;
        if (indexRef.current === KONAMI.length) {
          setTriggered(true);
          indexRef.current = 0;
          setTimeout(() => setTriggered(false), 5000);
        }
      } else {
        indexRef.current = 0;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {triggered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
        >
          {/* 파티클 폭풍 */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              initial={{
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 500),
                y: -30,
                rotate: 0,
              }}
              animate={{
                y: (typeof window !== "undefined" ? window.innerHeight : 800) + 30,
                rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                x: `+=${(Math.random() - 0.5) * 200}`,
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                delay: Math.random() * 1.5,
                ease: "linear",
              }}
            >
              {["🌸", "🍂", "❄️", "🌊", "✨", "🎉", "🌈"][i % 7]}
            </motion.span>
          ))}

          {/* 메시지 모달 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center pointer-events-auto max-w-sm"
            onClick={() => setTriggered(false)}
          >
            <span className="text-5xl block mb-3">🎮</span>
            <h3 className="text-xl font-bold text-primary">히든 이스터에그 발견!</h3>
            <p className="text-sm text-muted-foreground mt-2">
              당신은 호기심 가득한 탐험가시군요!<br />
              Mood Seasons는 당신의 모든 계절을 응원합니다.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-4">탭하여 닫기</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
