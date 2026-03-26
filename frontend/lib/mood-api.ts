import type { MoodEntry, MoodWeeklyReport } from "@/types/mood";
import { apiFetch } from "./api";

export async function createMoodEntry(data: {
  mood: string;
  mood_score: number;
  energy_level: number;
  note?: string;
  weather_icon?: string;
}): Promise<MoodEntry> {
  return apiFetch("/mood", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getMoodHistory(
  limit: number = 30,
  offset: number = 0
): Promise<MoodEntry[]> {
  return apiFetch(`/mood?limit=${limit}&offset=${offset}`);
}

export async function getWeeklyReport(): Promise<MoodWeeklyReport> {
  return apiFetch("/mood/report");
}

export async function getStreak(): Promise<{ streak: number }> {
  return apiFetch("/mood/streak");
}
