"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Faculty } from "@/data/faculties";
import { useLang } from "./LangProvider";

export function FacultyCard({ f, i }: { f: Faculty; i: number }) {
  const { t, lang } = useLang();
  const gap = f.score.human - f.score.ai;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: i * 0.04 }}
    >
      <Link
        href={`/faculty/${f.slug}`}
        className="hover-card block border border-rule bg-char/40 p-6 sm:p-7 h-full"
      >
        <div className="flex justify-between items-start mb-5">
          <span className="font-display text-3xl text-amber italic">{f.glyph}</span>
          <span className="font-mono-eyebrow">No. {String(f.index).padStart(2, "0")}</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl mb-1">
          {lang === "zh" ? f.zh : f.en}
        </h3>
        <div className="font-mono text-xs text-bone/40 mb-4">
          {lang === "zh" ? f.zhPinyin : f.zh}
        </div>
        <p className="text-bone/70 leading-relaxed text-sm mb-6 font-serif italic">
          {t(f.oneLine.en, f.oneLine.zh)}
        </p>
        <div className="space-y-2">
          <Bar label={t("Human", "人")} value={f.score.human} color="amber" />
          <Bar label={t("AI", "机")} value={f.score.ai} color="cyan" />
        </div>
        <div className="mt-5 flex justify-between items-center">
          <span className="font-mono-eyebrow">Δ {gap > 0 ? "+" : ""}{gap}</span>
          <span className="font-mono text-xs text-amber group-hover:text-bone">
            {t("Open →", "进入 →")}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function Bar({ label, value, color }: { label: string; value: number; color: "amber" | "cyan" }) {
  const c = color === "amber" ? "bg-amber" : "bg-cyan";
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] text-bone/50 w-12 uppercase tracking-widest">{label}</span>
      <div className="flex-1 h-[3px] bg-rule relative overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 ${c}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className="font-mono text-[11px] w-8 text-right text-bone/70">{value}</span>
    </div>
  );
}
