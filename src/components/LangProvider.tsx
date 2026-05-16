"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: <T,>(en: T, zh: T) => T };

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && (localStorage.getItem("lang") as Lang)) || null;
    const browser = typeof navigator !== "undefined" && navigator.language?.startsWith("zh") ? "zh" : "en";
    const initial: Lang = stored || (browser as Lang) || "en";
    setLangState(initial);
    document.documentElement.lang = initial === "zh" ? "zh-CN" : "en";
    document.body.dataset.lang = initial;
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", l);
      document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
      document.body.dataset.lang = l;
    }
  };

  const t = <T,>(en: T, zh: T): T => (lang === "zh" ? zh : en);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be inside LangProvider");
  return ctx;
}
