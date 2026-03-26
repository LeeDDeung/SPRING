export interface AchievementDef {
  key: string;
  emoji: string;
  title: string;
  description: string;
  message: string;
  unlocked: boolean;
  unlocked_at: string | null;
}
