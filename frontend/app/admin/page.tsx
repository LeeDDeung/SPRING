"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/hooks/useAdmin";
import { StatsCard } from "@/components/admin/StatsCard";
import { UserTable } from "@/components/admin/UserTable";
import { Button } from "@/components/ui/button";
import { getStats, getUsers } from "@/lib/admin-api";
import type { Stats, UserSummary } from "@/types/admin";

export default function AdminPage() {
  const router = useRouter();
  const { isAdmin, loading: authLoading, logout } = useAdmin();
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.replace("/");
    }
  }, [isAdmin, authLoading, router]);

  useEffect(() => {
    if (!isAdmin) return;

    async function fetchData() {
      try {
        const [statsData, usersData] = await Promise.all([getStats(), getUsers()]);
        setStats(statsData);
        setUsers(usersData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "데이터를 불러올 수 없습니다.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [isAdmin]);

  if (authLoading || !isAdmin) return null;

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">관리자 대시보드</h1>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {loading ? (
        <p className="text-sm text-muted-foreground">불러오는 중...</p>
      ) : (
        <>
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatsCard label="총 사용자" value={stats.total_users} icon="👥" />
              <StatsCard label="오늘 활성" value={stats.today_active_users} icon="🟢" />
              <StatsCard label="총 추천" value={stats.total_recommendations} icon="🌸" />
              <StatsCard label="총 채팅" value={stats.total_chats} icon="💬" />
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">사용자 목록</h2>
            <UserTable users={users} />
          </div>
        </>
      )}
    </div>
  );
}
