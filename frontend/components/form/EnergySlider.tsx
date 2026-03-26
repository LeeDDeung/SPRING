"use client";

import { Slider } from "@/components/ui/slider";

const ENERGY_LABELS = ["아주 낮음", "낮음", "보통", "높음", "아주 높음"];

interface EnergySliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function EnergySlider({ value, onChange }: EnergySliderProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        오늘은 어느 정도 움직일 수 있나요?
      </label>
      <Slider
        min={1}
        max={5}
        step={1}
        value={[value]}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        {ENERGY_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
