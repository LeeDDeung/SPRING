"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { CapsuleWriter } from "@/components/capsule/CapsuleWriter";
import { CapsuleList } from "@/components/capsule/CapsuleList";
import { getCapsuleList } from "@/lib/capsule-api";
import type { CapsuleListItem } from "@/types/capsule";

export default function CapsulePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<"write" | "list">("write");
  const [capsules, setCapsules] = useState<CapsuleListItem[]>([]);
  const [openableCount, setOpenableCount] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  const loadList = useCallback(async () => {
    try {
      const data = await getCapsuleList();
      setCapsules(data.capsules);
      setOpenableCount(data.openable_count);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (user) loadList();
  }, [user, loadList]);

  if (authLoading || !user) return null;

  const tabs = [
    { key: "write" as const, label: "편지 쓰기 ✍️" },
    { key: "list" as const, label: `보관함 📮${openableCount > 0 ? ` (${openableCount})` : ""}` },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-foreground">감정 타임캡슐</h2>
        <p className="text-sm text-muted-foreground mt-1">
          미래의 나에게 지금의 감정을 보내보세요
        </p>
      </motion.div>

      <div className="flex bg-muted rounded-xl p-1 gap-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              tab === t.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "write" && (
        <CapsuleWriter onCreated={() => { loadList(); setTab("list"); }} />
      )}

      {tab === "list" && (
        <CapsuleList capsules={capsules} onRefresh={loadList} />
      )}
    </div>
  );
}
