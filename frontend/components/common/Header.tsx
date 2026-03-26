"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { SeasonToggle } from "./SeasonToggle";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/recommend", label: "추천받기" },
    { href: "/diary", label: "다이어리" },
    { href: "/chatbot", label: "상담하기" },
    { href: "/capsule", label: "타임캡슐" },
    { href: "/sound", label: "힐링" },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-primary">
          Mood Seasons
        </Link>
        <div className="flex items-center gap-3">
          <nav className="flex gap-3 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition ${
                  pathname === item.href
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <SeasonToggle />
          {user ? (
            <div className="flex items-center gap-2 border-l border-border pl-3">
              <span className="text-xs text-muted-foreground">
                {user.nickname}
              </span>
              <button
                onClick={handleLogout}
                className="text-xs text-muted-foreground hover:text-destructive transition"
              >
                로그아웃
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-xs text-primary font-medium border-l border-border pl-3 hover:underline"
            >
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
