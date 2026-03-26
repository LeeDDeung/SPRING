"use client";

import { motion } from "framer-motion";

const WEATHERS = [
  { icon: "☀️", label: "맑음", score: 5 },
  { icon: "🌤️", label: "구름조금", score: 4 },
  { icon: "⛅", label: "흐림", score: 3 },
  { icon: "🌧️", label: "비", score: 2 },
  { icon: "⛈️", label: "폭풍", score: 1 },
  { icon: "🌫️", label: "안개", score: 2 },
  { icon: "❄️", label: "눈", score: 3 },
];

interface Props {
  value: string | null;
  onChange: (icon: string, score: number) => void;
}

export function WeatherSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">오늘의 마음 날씨</label>
      <div className="flex gap-2 flex-wrap justify-center">
        {WEATHERS.map((w) => (
          <motion.button
            key={w.icon}
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(w.icon, w.score)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all min-w-[3.5rem] ${
              value === w.icon
                ? "bg-primary/15 ring-2 ring-primary/40 scale-105"
                : "bg-muted/40 hover:bg-muted/70"
            }`}
          >
            <span className="text-2xl">{w.icon}</span>
            <span className="text-[10px] text-muted-foreground">{w.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
