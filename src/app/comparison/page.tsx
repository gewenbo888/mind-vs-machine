"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { RadarComparison } from "@/components/RadarComparison";
import { FACULTIES } from "@/data/faculties";
import { useLang } from "@/components/LangProvider";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ComparisonPage() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="font-mono-eyebrow mb-3">{t("THE MATRIX · 矩阵", "矩阵 · THE MATRIX")}</div>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.0] mb-6">
            {t("Side by side.", "并置对照。")}
          </h1>
          <p className="text-bone/70 text-xl font-serif max-w-3xl">
            {t(
              "Ten faculties, two scores, one verdict — at a glance.",
              "十种能力，两份评分，一项裁断——一目了然。",
            )}
          </p>
        </div>
      </section>

      <section className="border-t border-b border-rule bg-char/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <RadarComparison height={620} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("ROW BY ROW", "逐行")}
          title={t("The ten verdicts.", "十项裁断。")}
          kicker={t(
            "Click any row to dive into the full essay.",
            "点击任意行进入完整随笔。",
          )}
        />
        <div className="border border-rule bg-char/40 overflow-hidden">
          <div className="grid grid-cols-[1fr_90px_90px_70px] gap-2 px-5 py-3 font-mono-eyebrow border-b border-rule text-bone/60">
            <span>{t("FACULTY", "能力")}</span>
            <span className="text-right text-amber">{t("HUMAN", "人")}</span>
            <span className="text-right text-cyan">AI</span>
            <span className="text-right">Δ</span>
          </div>
          {FACULTIES.map((f, i) => {
            const delta = f.score.human - f.score.ai;
            return (
              <Link
                key={f.slug}
                href={`/faculty/${f.slug}`}
                className="block group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="grid grid-cols-[1fr_90px_90px_70px] gap-2 px-5 py-5 border-b border-rule items-center hover:bg-amber/5 transition"
                >
                  <div>
                    <div className="font-display text-2xl group-hover:text-amber transition">
                      {lang === "zh" ? f.zh : f.en}
                    </div>
                    <div className="font-mono text-[11px] text-bone/50 mt-1">
                      {lang === "zh" ? f.zhPinyin : f.zh}
                    </div>
                  </div>
                  <div className="text-right font-mono text-amber text-lg">{f.score.human}</div>
                  <div className="text-right font-mono text-cyan text-lg">{f.score.ai}</div>
                  <div className="text-right font-mono text-bone/70">{delta > 0 ? "+" : ""}{delta}</div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("THE GAP · 差距", "差距 · THE GAP")}
          title={t("Where humans still lead.", "人类仍领先之处。")}
        />
        <p className="text-bone/80 font-serif text-lg leading-relaxed mb-4">
          {t(
            "The largest gaps are not in intelligence — they are in what it is like to be. Subjective experience, self-awareness, complex emotion: these are not skill questions. They are existence questions.",
            "最大的差距不在智能——而在「身为某者」的滋味中。主观体验、自我意识、复杂情感：这些不是技能问题，而是存在问题。",
          )}
        </p>
        <p className="text-bone/80 font-serif text-lg leading-relaxed">
          {t(
            "The narrowest gaps are creativity and long-term memory. In the latter, machines have already passed us. The next contested frontier is intuition — the cheap fast guess that is usually right.",
            "最窄的差距是创造力与长期记忆。在记忆一项，机器已胜出。下一个争夺的前沿，是直觉——廉价、快速、通常却对的猜测。",
          )}
        </p>
      </section>
    </>
  );
}
