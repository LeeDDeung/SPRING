export interface RecommendationRequest {
  current_emotion: string;
  energy_level: number;
  social_preference: string;
  desired_vibe: string;
  free_text?: string;
  region?: string;
  season?: string;
}

export interface RecommendationResponse {
  recommendation_title: string;
  recommended_activity: string;
  place_style: string;
  music_mood: string;
  comfort_message: string;
  action_tip: string;
  emoji: string;
  color_mood: string;
}
