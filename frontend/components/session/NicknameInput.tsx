"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useSeason } from "@/hooks/useSeason";

const SEASON_BUTTON_TEXT = {
  spring: "봄 속으로 들어가기",
  summer: "여름 속으로 들어가기",
  autumn: "가을 속으로 들어가기",
  winter: "겨울 속으로 들어가기",
} as const;

interface NicknameInputProps {
  onSubmit: (nickname: string) => Promise<void>;
}

export function NicknameInput({ onSubmit }: NicknameInputProps) {
  const { season } = useSeason();
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nickname.length < 2 || nickname.length > 15) {
      setError("닉네임은 2~15자로 입력해주세요.");
      return;
    }
    if (!/^[a-zA-Z0-9가-힣_]+$/.test(nickname)) {
      setError("한글, 영문, 숫자, 밑줄(_)만 사용할 수 있어요.");
      return;
    }

    setLoading(true);
    try {
      await onSubmit(nickname);
    } catch {
      setError("세션 생성에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm space-y-4"
    >
      <div className="space-y-2">
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="닉네임을 입력해주세요"
          maxLength={15}
          className="w-full px-4 py-3 rounded-xl border border-border bg-card text-center text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
          autoFocus
        />
        {error && <p className="text-xs text-destructive text-center">{error}</p>}
      </div>
      <Button
        type="submit"
        disabled={loading || nickname.length < 2}
        className="w-full rounded-full py-6 text-base"
        size="lg"
      >
        {loading ? "입장 중..." : SEASON_BUTTON_TEXT[season]}
      </Button>
    </motion.form>
  );
}
