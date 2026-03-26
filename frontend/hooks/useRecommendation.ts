"use client";

import { useMutation } from "@tanstack/react-query";
import { createRecommendation } from "@/lib/api";
import type { RecommendationRequest } from "@/types/recommendation";

export function useRecommendation() {
  return useMutation({
    mutationFn: (data: RecommendationRequest) => createRecommendation(data),
  });
}
