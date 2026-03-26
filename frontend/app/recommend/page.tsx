"use client";

import { useState } from "react";
import { EmotionForm } from "@/components/form/EmotionForm";
import { ResultCard } from "@/components/recommendation/ResultCard";
import { RetryButton } from "@/components/recommendation/RetryButton";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useRecommendation } from "@/hooks/useRecommendation";
import { useSeason } from "@/hooks/useSeason";
import type { RecommendationFormValues } from "@/types/form";

export default function RecommendPage() {
  const [showResult, setShowResult] = useState(false);
  const { mutate, data, isPending, isError, error, reset } = useRecommendation();
  const { season, characterEmoji } = useSeason();

  const seasonLabel = { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" }[season];

  const handleSubmit = (formData: RecommendationFormValues) => {
    mutate(
      {
        current_emotion: formData.current_emotion,
        energy_level: formData.energy_level,
        social_preference: formData.social_preference,
        desired_vibe: formData.desired_vibe,
        free_text: formData.free_text || undefined,
        region: formData.region || undefined,
        season,
      },
      {
        onSuccess: () => setShowResult(true),
      }
    );
  };

  const handleRetry = () => {
    setShowResult(false);
    reset();
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">{characterEmoji} {seasonLabel} 추천받기</h2>
        <p className="text-sm text-muted-foreground mt-1">
          지금 상태를 알려주시면 {seasonLabel}에 어울리는 추천을 드릴게요
        </p>
      </div>

      {!showResult && !isPending && (
        <EmotionForm onSubmit={handleSubmit} isLoading={isPending} />
      )}

      {isPending && <LoadingSpinner />}

      {isError && (
        <div className="text-center py-8">
          <p className="text-destructive text-sm mb-4">
            {error instanceof Error ? error.message : "오류가 발생했습니다."}
          </p>
          <button
            onClick={handleRetry}
            className="text-sm text-primary underline"
          >
            다시 시도하기
          </button>
        </div>
      )}

      {showResult && data && (
        <>
          <ResultCard data={data} />
          <RetryButton onClick={handleRetry} />
        </>
      )}
    </div>
  );
}
