"use client";

import { useSeason, type Season } from "@/hooks/useSeason";

const SEASONS: { value: Season; emoji: string; label: string }[] = [
  { value: "spring", emoji: "🌸", label: "봄" },
  { value: "summer", emoji: "🌊", label: "여름" },
  { value: "autumn", emoji: "🍂", label: "가을" },
  { value: "winter", emoji: "❄️", label: "겨울" },
];

export function SeasonToggle() {
  const { season, setSeason } = useSeason();

  return (
    <div className="flex items-center gap-1 bg-muted/60 rounded-full p-0.5 transition-colors duration-700">
      {SEASONS.map((s) => (
        <button
          key={s.value}
          onClick={() => setSeason(s.value)}
          title={s.label}
          className={`text-sm px-1.5 py-0.5 rounded-full transition-all duration-300 ${
            season === s.value
              ? "bg-primary/15 shadow-sm scale-110 ring-1 ring-primary/30"
              : "hover:bg-card/50 opacity-50 hover:opacity-100"
          }`}
        >
          {s.emoji}
        </button>
      ))}
    </div>
  );
}
