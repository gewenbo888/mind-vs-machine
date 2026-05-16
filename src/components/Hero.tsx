"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangProvider";
import { NeuralBackground } from "./NeuralBackground";

export function Hero() {
  const { t, lang } = useLang();
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-48 sm:pb-32">
      <NeuralBackground density={80} opacity={0.42} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/40 to-ink pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-mono-eyebrow mb-8"
        >
          {t("Ⅹ · FACULTIES · 十大能力", "Ⅹ · 十大能力 · TEN FACULTIES")}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight"
        >
          {lang === "en" ? (
            <>
              <span className="text-bone">Mind</span>{" "}
              <span className="italic text-amber">vs</span>{" "}
              <span className="text-cyan">Machine</span>
            </>
          ) : (
            <>
              <span className="text-bone">心智</span>
              <span className="italic text-amber"> 与 </span>
              <span className="text-cyan">机器</span>
            </>
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-10 max-w-3xl mx-auto text-lg sm:text-xl text-bone/75 leading-relaxed font-serif"
        >
          {t(
            "Ten cognitive faculties. Two contenders. One question: where does intelligence end and consciousness begin?",
            "十种认知能力。两位对手。一个问题：智能终止于何处，意识又自何而始？",
          )}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-3 flex-wrap"
        >
          <a
            href="#atlas"
            className="font-mono text-xs uppercase tracking-widest text-ink bg-amber hover:bg-bone px-5 py-3 rounded-sm transition"
          >
            {t("Enter the atlas →", "进入图谱 →")}
          </a>
          <a
            href="/comparison"
            className="font-mono text-xs uppercase tracking-widest text-bone/80 hover:text-amber border border-rule hover:border-amber px-5 py-3 rounded-sm transition"
          >
            {t("Side-by-side", "并置对照")}
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { k: "10", v: t("Faculties", "能力") },
            { k: "2", v: t("Languages", "语言") },
            { k: "∞", v: t("Questions", "提问") },
            { k: "1", v: t("Atlas", "图谱") },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <div className="font-display text-4xl text-amber">{s.k}</div>
              <div className="font-mono-eyebrow mt-1">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
