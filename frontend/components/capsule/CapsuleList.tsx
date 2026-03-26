"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { openCapsule } from "@/lib/capsule-api";
import type { CapsuleListItem, CapsuleResponse } from "@/types/capsule";

interface Props {
  capsules: CapsuleListItem[];
  onRefresh: () => void;
}

export function CapsuleList({ capsules, onRefresh }: Props) {
  const [opening, setOpening] = useState<number | null>(null);
  const [openedCapsule, setOpenedCapsule] = useState<CapsuleResponse | null>(null);

  const handleOpen = async (id: number) => {
    setOpening(id);
    try {
      const result = await openCapsule(id);
      setOpenedCapsule(result);
      onRefresh();
    } catch {
      // ignore
    } finally {
      setOpening(null);
    }
  };

  if (capsules.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <span className="text-4xl block mb-3">💌</span>
        <p className="text-sm">아직 타임캡슐이 없어요</p>
        <p className="text-xs mt-1">미래의 나에게 편지를 써보세요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {openedCapsule && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setOpenedCapsule(null)}
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full space-y-4 max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.span
                  className="text-5xl block"
                  animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
                  transition={{ duration: 1 }}
                >
                  🎉
                </motion.span>
                <h3 className="text-lg font-bold mt-2">타임캡슐이 열렸어요!</h3>
                <p className="text-xs text-muted-foreground">
                  {new Date(openedCapsule.created_at).toLocaleDateString("ko-KR")}에 작성
                </p>
              </div>

              <div className="bg-muted/30 rounded-xl p-4 space-y-2">
                <p className="text-xs text-muted-foreground">그때의 감정: {openedCapsule.current_mood}</p>
                <p className="text-sm whitespace-pre-wrap">{openedCapsule.letter_content}</p>
              </div>

              <div className="bg-primary/5 rounded-xl p-4 space-y-2">
                <p className="text-xs font-medium text-primary">AI의 응원 메시지</p>
                <p className="text-sm">{openedCapsule.ai_encouragement}</p>
              </div>

              {openedCapsule.ai_reflection && (
                <div className="bg-secondary/10 rounded-xl p-4 space-y-2">
                  <p className="text-xs font-medium text-secondary-foreground">그때와 지금을 돌아보며</p>
                  <p className="text-sm">{openedCapsule.ai_reflection}</p>
                </div>
              )}

              <Button onClick={() => setOpenedCapsule(null)} className="w-full rounded-full" variant="outline">
                닫기
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {capsules.map((c) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className={`${c.can_open ? "border-primary/30 bg-primary/5" : c.is_opened ? "opacity-70" : ""}`}>
            <CardContent className="py-3 px-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {c.is_opened ? "📭" : c.can_open ? "✨" : "📮"}
                </span>
                <div>
                  <p className="text-sm font-medium">
                    {c.is_opened ? "열어본 캡슐" : c.can_open ? "지금 열 수 있어요!" : "봉인된 캡슐"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(c.created_at).toLocaleDateString("ko-KR")} 작성
                    {!c.is_opened && ` · ${new Date(c.open_date).toLocaleDateString("ko-KR")} 개봉`}
                  </p>
                </div>
              </div>
              {c.can_open && (
                <Button
                  size="sm"
                  className="rounded-full"
                  disabled={opening === c.id}
                  onClick={() => handleOpen(c.id)}
                >
                  {opening === c.id ? "여는 중..." : "열기"}
                </Button>
              )}
              {c.is_opened && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-full text-xs"
                  onClick={() => handleOpen(c.id)}
                >
                  다시 보기
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
