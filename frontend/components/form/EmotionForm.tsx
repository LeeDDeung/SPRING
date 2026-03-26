"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { EmotionSelect } from "./EmotionSelect";
import { EnergySlider } from "./EnergySlider";
import { SocialPreference } from "./SocialPreference";
import { VibeSelector } from "./VibeSelector";
import { RegionSelector } from "./RegionSelector";
import { FreeTextInput } from "./FreeTextInput";
import { recommendationFormSchema, type RecommendationFormValues } from "@/types/form";
import { useSeason } from "@/hooks/useSeason";

interface EmotionFormProps {
  onSubmit: (data: RecommendationFormValues) => void;
  isLoading: boolean;
}

const SEASON_SUBMIT_TEXT = {
  spring: "봄 추천 받기",
  summer: "여름 추천 받기",
  autumn: "가을 추천 받기",
  winter: "겨울 추천 받기",
} as const;

export function EmotionForm({ onSubmit, isLoading }: EmotionFormProps) {
  const { season } = useSeason();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationFormSchema),
    defaultValues: {
      current_emotion: "",
      energy_level: 3,
      social_preference: "",
      desired_vibe: "",
      region: "",
      free_text: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Controller
        name="current_emotion"
        control={control}
        render={({ field }) => (
          <EmotionSelect
            value={field.value}
            onChange={field.onChange}
            error={errors.current_emotion?.message}
          />
        )}
      />

      <Controller
        name="energy_level"
        control={control}
        render={({ field }) => (
          <EnergySlider value={field.value} onChange={field.onChange} />
        )}
      />

      <Controller
        name="social_preference"
        control={control}
        render={({ field }) => (
          <SocialPreference
            value={field.value}
            onChange={field.onChange}
            error={errors.social_preference?.message}
          />
        )}
      />

      <Controller
        name="desired_vibe"
        control={control}
        render={({ field }) => (
          <VibeSelector
            value={field.value}
            onChange={field.onChange}
            error={errors.desired_vibe?.message}
          />
        )}
      />

      <Controller
        name="region"
        control={control}
        render={({ field }) => (
          <RegionSelector
            value={field.value || ""}
            onChange={field.onChange}
            error={errors.region?.message}
          />
        )}
      />

      <Controller
        name="free_text"
        control={control}
        render={({ field }) => (
          <FreeTextInput value={field.value || ""} onChange={field.onChange} />
        )}
      />

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-full py-6 text-base"
        size="lg"
      >
        {isLoading ? "추천을 준비하고 있어요..." : SEASON_SUBMIT_TEXT[season]}
      </Button>
    </form>
  );
}
