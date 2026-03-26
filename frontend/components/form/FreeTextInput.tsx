"use client";

import { Textarea } from "@/components/ui/textarea";

interface FreeTextInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function FreeTextInput({ value, onChange }: FreeTextInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        더 알려주고 싶은 게 있나요? <span className="text-muted-foreground font-normal">(선택)</span>
      </label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="예: 햇빛 있는 곳에서 조용히 쉬고 싶어요"
        maxLength={500}
        rows={3}
        className="resize-none"
      />
      <p className="text-xs text-muted-foreground text-right">{value.length}/500</p>
    </div>
  );
}
