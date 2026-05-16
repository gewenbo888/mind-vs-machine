"use client";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FACULTIES, facultyBySlug } from "@/data/faculties";
import { useLang } from "@/components/LangProvider";
import { EvolutionTimeline } from "@/components/EvolutionTimeline";
import { SectionHeader } from "@/components/SectionHeader";
import { NeuralBackground } from "@/components/NeuralBackground";
import { ParallaxQuote } from "@/components/ParallaxQuote";

export default function FacultyPage() {
  const params = useParams<{ slug: string }>();
  const f = facultyBySlug(params.slug);
  const { t, lang } = useLang();
  if (!f) return notFound();

  const idx = FACULTIES.findIndex((x) => x.slug === f.slug);
  const prev = FACULTIES[(idx - 1 + FACULTIES.length) % FACULTIES.length];
  const next = FACULTIES[(idx + 1) % FACULTIES.length];

  const Paragraphs = ({ ps }: { ps: { en: string[]; zh: string[] } }) => (
    <div className="space-y-5">
      {(lang === "zh" ? ps.zh : ps.en).map((p, i) => (
        <p key={i} className="text-bone/85 leading-relaxed font-serif text-lg">{p}</p>
      ))}
    </div>
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 sm:pt-40 pb-16">
        <NeuralBackground density={50} opacity={0.28} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          <Link href="/" className="font-mono-eyebrow hover:text-amber transition inline-block mb-6">
            ← {t("BACK TO ATLAS", "返回图谱")}
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-display text-5xl text-amber italic">{f.glyph}</span>
            <div>
              <div className="font-mono-eyebrow">{t(`FACULTY № ${String(f.index).padStart(2, "0")}`, `第 ${f.index} 能力`)}</div>
              <div className="font-mono text-xs text-bone/50 mt-1">{f.zhPinyin}</div>
            </div>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight"
          >
            {lang === "zh" ? f.zh : f.en}
          </motion.h1>
          <p className="mt-8 font-serif italic text-2xl sm:text-3xl text-bone/75 leading-snug max-w-3xl">
            {t(f.oneLine.en, f.oneLine.zh)}
          </p>

          {/* Score callout */}
          <div className="mt-12 grid grid-cols-2 gap-4 max-w-2xl">
            <ScoreBlock label={t("Human", "人类")} value={f.score.human} color="amber" />
            <ScoreBlock label={t("AI · 2026", "AI · 2026")} value={f.score.ai} color="cyan" />
          </div>
        </div>
      </section>

      {/* Definition */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("DEFINITION · 定义", "定义 · DEFINITION")}
          title={t("What we mean.", "我们指的是。")}
        />
        <Paragraphs ps={f.definition} />
      </section>

      {/* Human vs Machine columns */}
      <section className="border-t border-b border-rule bg-char/25">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 grid md:grid-cols-2 gap-12">
          <div>
            <div className="font-mono-eyebrow mb-3 text-amber">{t("THE HUMAN", "人类")}</div>
            <h3 className="font-display text-4xl mb-6">{t("In the brain", "在大脑中")}</h3>
            <Paragraphs ps={f.human} />
          </div>
          <div>
            <div className="font-mono-eyebrow mb-3 text-cyan">{t("THE MACHINE", "机器")}</div>
            <h3 className="font-display text-4xl mb-6">{t("In silicon", "在硅基中")}</h3>
            <Paragraphs ps={f.machine} />
          </div>
        </div>
      </section>

      {/* Evolution */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("LINEAGE · 世系", "世系 · LINEAGE")}
          title={t("How we arrived here.", "我们如何走到此处。")}
        />
        <EvolutionTimeline items={f.evolution} />
      </section>

      {/* Quote */}
      <section className="border-t border-rule bg-char/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
          <ParallaxQuote en={f.quote.text.en} zh={f.quote.text.zh} who={f.quote.who} lang={lang} />
        </div>
      </section>

      {/* Frontier */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("FRONTIER · 前沿", "前沿 · FRONTIER")}
          title={t("Where the edge moves next.", "边界下一步去向何方。")}
        />
        <Paragraphs ps={f.frontier} />
      </section>

      {/* Applications */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeader
            eyebrow={t("APPLY · 应用", "应用 · APPLY")}
            title={t("Where it touches the world.", "它如何触及世界。")}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            {f.applications.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-rule bg-char/40 p-6 hover-card"
              >
                <span className="font-display text-3xl text-amber italic">{String(i + 1).padStart(2, "0")}.</span>
                <p className="mt-3 font-serif text-lg text-bone/85">{lang === "zh" ? a.zh : a.en}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeader
          eyebrow={t("PHILOSOPHY · 哲思", "哲思 · PHILOSOPHY")}
          title={t("Why it matters.", "为何要紧。")}
        />
        <Paragraphs ps={f.philosophy} />
      </section>

      {/* Prev / Next */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid grid-cols-2 gap-6">
          <Link href={`/faculty/${prev.slug}`} className="hover-card block border border-rule bg-char/40 p-6">
            <div className="font-mono-eyebrow mb-2">← {t("PREVIOUS", "上一项")}</div>
            <div className="font-display text-2xl">{lang === "zh" ? prev.zh : prev.en}</div>
          </Link>
          <Link href={`/faculty/${next.slug}`} className="hover-card block border border-rule bg-char/40 p-6 text-right">
            <div className="font-mono-eyebrow mb-2">{t("NEXT", "下一项")} →</div>
            <div className="font-display text-2xl">{lang === "zh" ? next.zh : next.en}</div>
          </Link>
        </div>
      </section>
    </>
  );
}

function ScoreBlock({ label, value, color }: { label: string; value: number; color: "amber" | "cyan" }) {
  const c = color === "amber" ? "text-amber bg-amber" : "text-cyan bg-cyan";
  return (
    <div className="border border-rule bg-char/40 p-5">
      <div className="font-mono-eyebrow mb-2">{label}</div>
      <div className={`font-display text-5xl ${c.split(" ")[0]}`}>{value}<span className="text-bone/30 text-2xl">/100</span></div>
      <div className="mt-3 h-[3px] bg-rule">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${c.split(" ")[1]}`}
        />
      </div>
    </div>
  );
}
