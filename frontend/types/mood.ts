export interface MoodEntry {
  id: number;
  mood: string;
  mood_score: number;
  energy_level: number;
  note: string | null;
  weather_icon: string | null;
  created_at: string;
}

export interface MoodTrendDay {
  date: string;
  avg_score: number;
  count: number;
}

export interface MoodWeeklyReport {
  period_start: string;
  period_end: string;
  total_entries: number;
  avg_mood_score: number;
  avg_energy: number;
  most_frequent_mood: string;
  mood_distribution: Record<string, number>;
  daily_trend: MoodTrendDay[];
  streak: number;
}
