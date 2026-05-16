"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangProvider";

export type TimelineItem = { year: string; en: string; zh: string; side?: "human" | "ai" | "both" };

export function EvolutionTimeline({ items, dense = false }: { items: TimelineItem[]; dense?: boolean }) {
  const { lang } = useLang();
  return (
    <div className="relative">
      <div className="absolute left-[78px] sm:left-[120px] top-0 bottom-0 w-px bg-rule" />
      <ul className={`space-y-${dense ? 4 : 8}`}>
        {items.map((it, i) => (
          <motion.li
            key={`${it.year}-${i}`}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.03 }}
            className="relative pl-[100px] sm:pl-[160px]"
          >
            <span className="absolute left-0 top-0 font-mono text-[11px] text-bone/40 w-[70px] sm:w-[110px] text-right pr-3">
              {it.year}
            </span>
            <span
              className={`absolute left-[74px] sm:left-[116px] top-[6px] w-[9px] h-[9px] rounded-full ${
                it.side === "ai" ? "bg-cyan" : it.side === "human" ? "bg-amber" : "bg-bone/50"
              }`}
            />
            <p className="text-bone/85 font-serif leading-snug">
              {lang === "zh" ? it.zh : it.en}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
