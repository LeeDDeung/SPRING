"use client";

import Link from "next/link";
import type { UserSummary } from "@/types/admin";

interface UserTableProps {
  users: UserSummary[];
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function UserTable({ users }: UserTableProps) {
  if (users.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        아직 사용자가 없습니다.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="pb-2 font-medium">닉네임</th>
            <th className="pb-2 font-medium">생성일</th>
            <th className="pb-2 font-medium">마지막 활동</th>
            <th className="pb-2 font-medium text-center">추천</th>
            <th className="pb-2 font-medium text-center">채팅</th>
            <th className="pb-2 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.session_id} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-3 font-medium text-foreground">{user.nickname}</td>
              <td className="py-3 text-muted-foreground">{formatDate(user.created_at)}</td>
              <td className="py-3 text-muted-foreground">{formatDate(user.last_active_at)}</td>
              <td className="py-3 text-center">{user.recommendation_count}</td>
              <td className="py-3 text-center">{user.chat_count}</td>
              <td className="py-3">
                <Link
                  href={`/admin/users/${user.session_id}`}
                  className="text-primary hover:underline text-xs"
                >
                  상세
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
