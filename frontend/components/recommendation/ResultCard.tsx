"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RecommendationResponse } from "@/types/recommendation";
import { ActivityCard } from "./ActivityCard";
import { MoodMessageCard } from "./MoodMessageCard";

interface ResultCardProps {
  data: RecommendationResponse;
}

export function ResultCard({ data }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <Card className="border-primary/20 bg-card shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl text-primary">
            {data.emoji && <span className="mr-2">{data.emoji}</span>}
            {data.recommendation_title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{data.recommended_activity}</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <ActivityCard title="장소 분위기" content={data.place_style} />
        <ActivityCard title="음악 무드" content={data.music_mood} />
      </div>

      <MoodMessageCard
        comfortMessage={data.comfort_message}
        actionTip={data.action_tip}
      />
    </motion.div>
  );
}
