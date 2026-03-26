"use client";

import { Button } from "@/components/ui/button";

interface RetryButtonProps {
  onClick: () => void;
}

export function RetryButton({ onClick }: RetryButtonProps) {
  return (
    <div className="flex justify-center pt-4">
      <Button
        onClick={onClick}
        variant="outline"
        className="rounded-full px-6"
      >
        다시 추천받기
      </Button>
    </div>
  );
}
