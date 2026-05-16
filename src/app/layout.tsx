import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://mind-vs-machine.psyverse.fun"),
  title: "Mind vs Machine — The Ten Faculties of Consciousness | 心智与机器 · 意识的十大能力",
  description:
    "A bilingual atlas of the ten faculties that separate — and may someday unite — the human brain and artificial intelligence. Self-awareness, emotion, creativity, memory, intuition, qualia, free will, morality, complex feeling, identity. Deep essays, interactive charts, and the philosophical stakes.",
  keywords: [
    "mind vs machine", "consciousness", "artificial intelligence", "qualia",
    "free will", "self-awareness", "AI philosophy", "human cognition",
    "心智与机器", "意识", "人工智能", "感受质", "自由意志", "自我意识", "AI 哲学", "人类认知",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Mind vs Machine · 心智与机器" }],
    title: "Mind vs Machine — The Ten Faculties",
    description:
      "Ten cognitive faculties. Two contenders: the human brain and the rising machine. A bilingual deep-dive into where they meet, where they part, and what is at stake.",
    url: "https://mind-vs-machine.psyverse.fun/",
    siteName: "Mind vs Machine · Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Mind vs Machine — The Ten Faculties of Consciousness",
    description: "Bilingual atlas of the ten faculties that separate human and AI cognition.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#e8a93b" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain min-h-screen bg-ink text-bone">
        <LangProvider>
          <Nav />
          <main className="relative z-10">{children}</main>
          <Footer />
        </LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
