"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSeason, type Season } from "@/hooks/useSeason";

const SEASON_LOADING_MESSAGES: Record<Season, string[]> = {
  spring: [
    "봄바람이 불어오고 있어요 🌿",
    "벚꽃이 피는 중이에요 🌸",
    "따뜻한 햇살을 모으고 있어요 ☀️",
    "봄 향기를 찾고 있어요 🌷",
  ],
  summer: [
    "시원한 바람이 불어오고 있어요 🌊",
    "파도 소리가 들려요 🏖️",
    "여름 햇살을 모으고 있어요 ☀️",
    "상쾌한 여름을 준비하고 있어요 🍉",
  ],
  autumn: [
    "가을 바람이 불어오고 있어요 🍂",
    "단풍이 물드는 중이에요 🍁",
    "따뜻한 차 한 잔을 준비하고 있어요 ☕",
    "가을 향기를 찾고 있어요 🌾",
  ],
  winter: [
    "포근한 눈이 내리고 있어요 ❄️",
    "따뜻한 코코아를 준비하고 있어요 ☕",
    "겨울 이야기를 모으고 있어요 🧣",
    "벽난로에 불을 지피고 있어요 🔥",
  ],
};

export function LoadingSpinner() {
  const { season } = useSeason();
  const messages = SEASON_LOADING_MESSAGES[season];

  const [msgIndex, setMsgIndex] = useState(
    () => Math.floor(Math.random() * messages.length)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <motion.div
        className="w-10 h-10 rounded-full border-3 border-primary/30 border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <motion.p
        key={msgIndex}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm text-muted-foreground"
      >
        {messages[msgIndex]}
      </motion.p>
    </div>
  );
}
