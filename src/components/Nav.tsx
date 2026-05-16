"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { useEffect, useState } from "react";

export function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    h();
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md bg-ink/80 border-b border-rule" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-display italic text-2xl text-amber group-hover:text-bone transition">M</span>
          <span className="font-mono-eyebrow text-bone/70 group-hover:text-bone transition hidden sm:inline">
            {t("MIND vs MACHINE", "心智 · 机器")}
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <NavLink href="/comparison">{t("Compare", "对比")}</NavLink>
          <NavLink href="/evolution">{t("Evolution", "演进")}</NavLink>
          <NavLink href="/future">{t("Future", "未来")}</NavLink>
          <NavLink href="/applications">{t("Apply", "应用")}</NavLink>
          <button
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="ml-2 font-mono text-xs text-bone/70 hover:text-amber border border-rule hover:border-amber px-2 py-1 rounded-sm transition"
            aria-label="Toggle language"
          >
            {lang === "en" ? "中文" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-mono text-xs uppercase tracking-widest text-bone/60 hover:text-amber transition hidden md:inline-block"
    >
      {children}
    </Link>
  );
}
