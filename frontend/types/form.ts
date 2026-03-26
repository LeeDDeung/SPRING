import { z } from "zod";

export const recommendationFormSchema = z.object({
  current_emotion: z.string().min(1, "감정을 선택해주세요"),
  energy_level: z.number().min(1).max(5),
  social_preference: z.string().min(1, "선호도를 선택해주세요"),
  desired_vibe: z.string().min(1, "분위기를 선택해주세요"),
  free_text: z.string().max(500).optional(),
  region: z.string().optional(),
});

export type RecommendationFormValues = z.infer<typeof recommendationFormSchema>;
