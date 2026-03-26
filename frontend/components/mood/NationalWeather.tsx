"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001/api/v1";

interface NationalWeatherData {
  weather_icon: string;
  weather_label: string;
  avg_score: number;
  participant_count: number;
}

export function NationalWeather() {
  const [data, setData] = useState<NationalWeatherData | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/mood/national-weather`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data || data.participant_count === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="border-primary/10 bg-primary/5">
        <CardContent className="py-3 px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{data.weather_icon}</span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  오늘 대한민국 마음 날씨: {data.weather_label}
                </p>
                <p className="text-xs text-muted-foreground">
                  참여 {data.participant_count}명
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
