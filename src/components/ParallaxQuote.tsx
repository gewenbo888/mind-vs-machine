"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ParallaxQuote({ en, zh, who, lang }: { en: string; zh: string; who: string; lang: "en" | "zh" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  return (
    <div ref={ref} className="my-24 sm:my-32 text-center">
      <motion.blockquote
        style={{ y }}
        className="font-display italic text-3xl sm:text-5xl leading-tight text-bone max-w-4xl mx-auto"
      >
        “{lang === "zh" ? zh : en}”
      </motion.blockquote>
      <div className="font-mono-eyebrow mt-6">— {who}</div>
    </div>
  );
}
