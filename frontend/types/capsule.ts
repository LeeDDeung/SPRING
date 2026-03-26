export interface CapsuleCreate {
  current_mood: string;
  letter_content: string;
  open_date: string; // YYYY-MM-DD
}

export interface CapsuleResponse {
  id: number;
  current_mood: string;
  letter_content: string;
  ai_encouragement: string;
  open_date: string;
  is_opened: boolean;
  ai_reflection: string | null;
  created_at: string;
  opened_at: string | null;
}

export interface CapsuleListItem {
  id: number;
  current_mood: string;
  open_date: string;
  is_opened: boolean;
  can_open: boolean;
  created_at: string;
}

export interface CapsuleListResponse {
  capsules: CapsuleListItem[];
  total: number;
  openable_count: number;
}
