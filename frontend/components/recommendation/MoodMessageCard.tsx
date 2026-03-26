"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface MoodMessageCardProps {
  comfortMessage: string;
  actionTip: string;
}

export function MoodMessageCard({ comfortMessage, actionTip }: MoodMessageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <Card className="bg-accent/40 border-accent">
        <CardContent className="pt-6 space-y-3">
          <p className="text-base text-foreground italic leading-relaxed">
            &ldquo;{comfortMessage}&rdquo;
          </p>
          <p className="text-sm text-muted-foreground">{actionTip}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
