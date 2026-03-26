"use client";

const OPTIONS = [
  { value: "alone", label: "혼자" },
  { value: "with_someone", label: "둘이서" },
  { value: "crowd_ok", label: "사람 많아도 OK" },
];

interface SocialPreferenceProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function SocialPreference({ value, onChange, error }: SocialPreferenceProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">누구와 함께하고 싶나요?</label>
      <div className="flex gap-2">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
              value === option.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
