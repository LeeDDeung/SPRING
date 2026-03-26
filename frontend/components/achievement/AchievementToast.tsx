"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { AchievementDef } from "@/types/achievement";

interface Props {
  achievement: AchievementDef | null;
  onClose: () => void;
}

export function AchievementToast({ achievement, onClose }: Props) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 80, scale: 0.8 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-card border border-primary/30 shadow-xl rounded-2xl px-6 py-4 flex items-center gap-4 max-w-sm"
          onClick={onClose}
        >
          <motion.span
            className="text-4xl"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.6, repeat: 2 }}
          >
            {achievement.emoji}
          </motion.span>
          <div>
            <p className="text-xs text-primary font-medium">업적 달성!</p>
            <p className="text-sm font-bold">{achievement.title}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{achievement.message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
