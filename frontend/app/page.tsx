"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useSeason } from "@/hooks/useSeason";
import { getStreak } from "@/lib/mood-api";
import { NationalWeather } from "@/components/mood/NationalWeather";

export default function HomePage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { season, characterEmoji } = useSeason();
  const [streak, setStreak] = useState(0);

  const seasonLabel = { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" }[season];

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getStreak().then((d) => setStreak(d.streak)).catch(() => {});
    }
  }, [user]);

  if (loading || !user) return null;

  const services = [
    {
      href: "/recommend",
      emoji: characterEmoji,
      title: `${seasonLabel} 추천 받기`,
      desc: "감정과 분위기에 맞는 활동, 장소, 음악을 추천받아 보세요",
      border: "border-primary/20 hover:border-primary/40",
    },
    {
      href: "/chatbot",
      emoji: "💬",
      title: "마음 상담하기",
      desc: `${({ spring: "봄이", summer: "여름이", autumn: "가을이", winter: "겨울이" })[season]}와 함께 마음을 나누고 따뜻한 위로를 받아보세요`,
      border: "border-secondary/40 hover:border-secondary/60",
    },
    {
      href: "/diary",
      emoji: "📝",
      title: "감정 다이어리",
      desc: "매일의 감정을 기록하고 나의 마음 패턴을 발견해보세요",
      border: "border-accent/40 hover:border-accent/60",
    },
    {
      href: "/sound",
      emoji: "🎵",
      title: "사운드 & 힐링",
      desc: "호흡 가이드와 명상으로 마음의 평화를 찾아보세요",
      border: "border-primary/15 hover:border-primary/30",
    },
    {
      href: "/capsule",
      emoji: "💌",
      title: "타임캡슐",
      desc: "미래의 나에게 감정을 담은 편지를 보내보세요",
      border: "border-secondary/30 hover:border-secondary/50",
    },
  ];

  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg space-y-6 text-center"
      >
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            <span className="text-primary">{user.nickname}</span>님, 안녕하세요
          </h1>
          <p className="text-muted-foreground">오늘의 {seasonLabel}은 어떤 모습인가요?</p>
        </div>

        {streak > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
          >
            🔥 {streak}일 연속 기록 중!
          </motion.div>
        )}

        <NationalWeather />

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((svc, i) => (
            <Link key={svc.href} href={svc.href} className={i === services.length - 1 && services.length % 2 !== 0 ? "sm:col-span-2" : ""}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (i + 1) }}
              >
                <Card className={`h-full cursor-pointer ${svc.border} hover:shadow-md transition-all`}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{svc.emoji}</span> {svc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{svc.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
