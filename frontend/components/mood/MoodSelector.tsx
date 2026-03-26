"use client";

const MOODS = [
  { value: "행복", emoji: "😊", score: 5 },
  { value: "평온", emoji: "😌", score: 4 },
  { value: "보통", emoji: "😐", score: 3 },
  { value: "우울", emoji: "😔", score: 2 },
  { value: "힘듦", emoji: "😢", score: 1 },
];

interface MoodSelectorProps {
  value: string;
  onChange: (mood: string, score: number) => void;
}

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">지금 기분이 어떤가요?</label>
      <div className="flex justify-between gap-2">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => onChange(m.value, m.score)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all ${
              value === m.value
                ? "bg-primary/10 border-2 border-primary scale-105"
                : "bg-muted border-2 border-transparent hover:bg-accent"
            }`}
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-xs font-medium">{m.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { MOODS };
