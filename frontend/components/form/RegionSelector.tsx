"use client";

import { useSeason } from "@/hooks/useSeason";

const SEASON_LABEL = {
  spring: "어디서 봄을 즐기고 싶나요?",
  summer: "어디서 여름을 즐기고 싶나요?",
  autumn: "어디서 가을을 즐기고 싶나요?",
  winter: "어디서 겨울을 즐기고 싶나요?",
} as const;

const REGIONS = [
  { value: "서울/경기", label: "서울/경기" },
  { value: "부산/경남", label: "부산/경남" },
  { value: "대구/경북", label: "대구/경북" },
  { value: "대전/충청", label: "대전/충청" },
  { value: "광주/전라", label: "광주/전라" },
  { value: "강원", label: "강원" },
  { value: "제주", label: "제주" },
];

interface RegionSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function RegionSelector({ value, onChange, error }: RegionSelectorProps) {
  const { season } = useSeason();

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        {SEASON_LABEL[season]} <span className="text-muted-foreground font-normal">(선택)</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {REGIONS.map((region) => (
          <button
            key={region.value}
            type="button"
            onClick={() => onChange(value === region.value ? "" : region.value)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              value === region.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {region.label}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
