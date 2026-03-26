export interface AdminVerifyResponse {
  token: string;
  expires_at: string;
}

export interface UserSummary {
  session_id: string;
  nickname: string;
  created_at: string;
  last_active_at: string | null;
  recommendation_count: number;
  chat_count: number;
}

export interface Stats {
  total_users: number;
  today_active_users: number;
  total_recommendations: number;
  total_chats: number;
}
