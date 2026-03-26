"use client";

import { useSeason } from "@/hooks/useSeason";

const VIBES = [
  "잔잔한", "활기찬", "로맨틱한", "자유로운",
  "따뜻한", "모험적인", "차분한", "상쾌한",
];

const SEASON_LABEL = {
  spring: "어떤 봄을 보내고 싶나요?",
  summer: "어떤 여름을 보내고 싶나요?",
  autumn: "어떤 가을을 보내고 싶나요?",
  winter: "어떤 겨울을 보내고 싶나요?",
} as const;

interface VibeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function VibeSelector({ value, onChange, error }: VibeSelectorProps) {
  const { season } = useSeason();

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{SEASON_LABEL[season]}</label>
      <div className="flex flex-wrap gap-2">
        {VIBES.map((vibe) => (
          <button
            key={vibe}
            type="button"
            onClick={() => onChange(vibe)}
            className={`px-3.5 py-1.5 rounded-full text-sm transition-all ${
              value === vibe
                ? "bg-secondary text-secondary-foreground ring-1 ring-primary/30 shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {vibe}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
