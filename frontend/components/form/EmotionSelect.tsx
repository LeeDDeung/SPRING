"use client";

const EMOTIONS = [
  { value: "무기력", label: "무기력해요" },
  { value: "우울", label: "우울해요" },
  { value: "평온", label: "평온해요" },
  { value: "설렘", label: "설레요" },
  { value: "불안", label: "불안해요" },
  { value: "행복", label: "행복해요" },
  { value: "지침", label: "지쳤어요" },
  { value: "외로움", label: "외로워요" },
];

interface EmotionSelectProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function EmotionSelect({ value, onChange, error }: EmotionSelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">지금 마음은 어떤가요?</label>
      <div className="flex flex-wrap gap-2">
        {EMOTIONS.map((emotion) => (
          <button
            key={emotion.value}
            type="button"
            onClick={() => onChange(emotion.value)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              value === emotion.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {emotion.label}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
