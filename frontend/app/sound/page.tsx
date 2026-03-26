"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useSeason } from "@/hooks/useSeason";
import { BreathingGuide } from "@/components/sound/BreathingGuide";
import { MeditationTimer } from "@/components/sound/MeditationTimer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SOUNDSCAPES = {
  spring: [
    { emoji: "🌸", name: "벚꽃 아래 카페", desc: "새소리와 카페 화이트노이즈" },
    { emoji: "🌧️", name: "봄비 내리는 창가", desc: "잔잔한 빗소리와 피아노" },
    { emoji: "🌿", name: "새싹 숲길", desc: "바람소리와 새소리" },
  ],
  summer: [
    { emoji: "🏖️", name: "바닷가 선셋", desc: "파도소리와 갈매기" },
    { emoji: "🌴", name: "여름밤 테라스", desc: "매미소리와 잔잔한 재즈" },
    { emoji: "💧", name: "시원한 계곡", desc: "물소리와 자연의 소리" },
  ],
  autumn: [
    { emoji: "🍂", name: "단풍길 산책", desc: "낙엽 밟는 소리와 바람" },
    { emoji: "☕", name: "가을 카페", desc: "커피 내리는 소리와 재즈" },
    { emoji: "📖", name: "비 오는 서재", desc: "빗소리와 벽난로" },
  ],
  winter: [
    { emoji: "🔥", name: "벽난로 옆 독서", desc: "벽난로 소리와 느린 피아노" },
    { emoji: "❄️", name: "눈 내리는 밤", desc: "고요한 눈소리와 첼로" },
    { emoji: "🍫", name: "코코아 카페", desc: "따뜻한 카페 분위기와 어쿠스틱" },
  ],
};

export default function SoundPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { season } = useSeason();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

  const seasonLabel = { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" }[season];
  const sounds = SOUNDSCAPES[season];

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-foreground">사운드 & 힐링</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {seasonLabel} 감성 사운드스케이프와 명상으로 마음을 쉬어가세요
        </p>
      </motion.div>

      {/* 사운드스케이프 카드 */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">{seasonLabel} 사운드스케이프</h3>
        {sounds.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="cursor-pointer hover:shadow-md transition-all border-primary/10 hover:border-primary/30">
              <CardContent className="py-3 px-4 flex items-center gap-4">
                <span className="text-3xl">{s.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
                <span className="text-xs text-primary">▶</span>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        <p className="text-[10px] text-center text-muted-foreground">
          사운드 기능은 향후 Web Audio API로 확장 예정입니다
        </p>
      </div>

      {/* 호흡 가이드 */}
      <Card className="border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">호흡 가이드</CardTitle>
        </CardHeader>
        <CardContent>
          <BreathingGuide />
        </CardContent>
      </Card>

      {/* 명상 타이머 */}
      <Card className="border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">미니 명상</CardTitle>
        </CardHeader>
        <CardContent>
          <MeditationTimer />
        </CardContent>
      </Card>
    </div>
  );
}
