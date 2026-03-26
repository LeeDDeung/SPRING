import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/lib/query-provider";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { SeasonProvider } from "@/components/common/SeasonProvider";
import { AuthProvider } from "@/components/common/AuthProvider";
import { KonamiEasterEgg } from "@/components/common/KonamiEasterEgg";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mood Seasons - 사계절 감정 힐링 서비스",
    template: "%s | Mood Seasons",
  },
  description:
    "당신의 감정에 어울리는 계절을 추천해드려요. AI 기반 사계절 추천, 마음 상담, 감정 다이어리, 타임캡슐.",
  keywords: ["사계절", "감정", "추천", "멘탈케어", "상담", "다이어리", "힐링", "타임캡슐"],
  openGraph: {
    title: "Mood Seasons - 사계절 감정 힐링 서비스",
    description: "AI가 당신의 감정에 맞는 계절을 추천해드려요",
    type: "website",
    locale: "ko_KR",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Spring Mood",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f5a0b5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <QueryProvider>
          <AuthProvider>
            <SeasonProvider>
              <ErrorBoundary>
                <Header />
                <main className="flex-1 relative z-10">{children}</main>
                <Footer />
                <KonamiEasterEgg />
              </ErrorBoundary>
            </SeasonProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
