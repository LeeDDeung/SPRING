"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { getAchievements } from "@/lib/achievement-api";
import type { AchievementDef } from "@/types/achievement";

export function AchievementList() {
  const [achievements, setAchievements] = useState<AchievementDef[]>([]);

  useEffect(() => {
    getAchievements().then(setAchievements).catch(() => {});
  }, []);

  if (achievements.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold">업적 뱃지</h3>
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((a, i) => (
          <motion.div
            key={a.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={`${a.unlocked ? "" : "opacity-40 grayscale"}`}>
              <CardContent className="py-3 px-4 text-center">
                <span className="text-2xl block">{a.unlocked ? a.emoji : "❓"}</span>
                <p className="text-xs font-medium mt-1">{a.unlocked ? a.title : "???"}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {a.unlocked ? a.description : "달성 조건을 채워보세요"}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
