import type { AchievementDef } from "@/types/achievement";
import { apiFetch } from "./api";

export async function getAchievements(): Promise<AchievementDef[]> {
  return apiFetch("/achievements");
}

export async function checkAchievement(trigger: string): Promise<{ unlocked: AchievementDef | null }> {
  return apiFetch(`/achievements/check?trigger=${trigger}`, { method: "POST" });
}
