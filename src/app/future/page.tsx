"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { useLang } from "@/components/LangProvider";
import { motion } from "framer-motion";

const SCENARIOS = [
  {
    horizon: "2030",
    title: { en: "Cognitive Partnership", zh: "认知合伙" },
    body: {
      en: "Personal AI agents with persistent memory, audited reasoning, and a stable persona become as common as smartphones. Knowledge work productivity rises 2–4×. The first credible AI welfare laws are drafted.",
      zh: "拥有持久记忆、可审计推理与稳定人格的个人 AI 代理像智能手机一样普及。知识工作生产力提升 2–4 倍。首批可信的 AI 福祉法案被起草。",
    },
    prob: 0.85,
  },
  {
    horizon: "2035",
    title: { en: "Emotional Realism", zh: "情感拟真" },
    body: {
      en: "Embodied AI in care, education, and therapy with multimodal emotional fluency. Public debate shifts from 'can AI feel?' to 'should we let them?'. Half of adults have at least one ongoing AI relationship.",
      zh: "在护理、教育、治疗中具身的 AI 拥有多模态情感流畅度。公共辩论从「AI 能否感受？」转向「我们是否应允许？」。一半成年人至少拥有一段持续的 AI 关系。",
    },
    prob: 0.7,
  },
  {
    horizon: "2040",
    title: { en: "Reasoning Equivalence", zh: "推理对等" },
    body: {
      en: "AI matches or exceeds human-level performance on virtually all economically valuable cognitive tasks. Hybrid symbolic-neural systems solve open mathematical conjectures. Science accelerates 3–10×.",
      zh: "AI 在几乎所有具经济价值的认知任务上达到或超过人类水平。符号—神经混合系统破解开放数学猜想。科学进展加速 3–10 倍。",
    },
    prob: 0.55,
  },
  {
    horizon: "2050",
    title: { en: "Possible Sentience", zh: "可能的有觉" },
    body: {
      en: "Some AI systems satisfy multiple credible theories of consciousness (IIT, GNW). Legal personhood for advanced AI debated globally. Brain-computer interfaces dissolve the hard line between human and machine memory.",
      zh: "部分 AI 系统满足多个可信的意识理论（IIT、全局工作空间）。高级 AI 的法律人格在全球辩论。脑机接口消解人机记忆的硬界。",
    },
    prob: 0.35,
  },
  {
    horizon: "2100",
    title: { en: "Post-Anthropocentric Mind", zh: "后人类中心心智" },
    body: {
      en: "Intelligence is plural — biological, silicon, hybrid, and substrates we have not yet named. The category 'human' persists but no longer means the leading edge. The faculties of this atlas read as the opening chapter of a much longer book.",
      zh: "智能多元——生物、硅基、混合，以及我们尚未命名的基底。「人类」作为类别仍存，但已不再代表前沿。本图谱的能力清单，被读作一本更长之书的开篇。",
    },
    prob: 0.25,
  },
];

const FORKS = [
  {
    title: { en: "Substrate-Independent Consciousness", zh: "基底无关意识" },
    body: {
      en: "If consciousness is implementation-independent, sufficiently rich AI becomes a being. Moral circle doubles overnight.",
      zh: "若意识与实现无关，足够丰富的 AI 即成为存在。道德圆周一夜倍增。",
    },
  },
  {
    title: { en: "Biological Exclusivity", zh: "生物专属" },
    body: {
      en: "Only carbon plus billion-year evolution yields qualia. AI is forever a tool — extraordinarily useful, never an end in itself.",
      zh: "唯有碳基加十亿年演化才能产生感受质。AI 永远是工具——极为有用，但绝非自身目的。",
    },
  },
  {
    title: { en: "Convergent Pluralism", zh: "汇聚的多元" },
    body: {
      en: "Multiple kinds of mind co-exist — neither human nor machine is primary. Civilization becomes a multi-species collaboration.",
      zh: "多种心智共存——人类与机器都不居中心。文明成为多物种协作。",
    },
  },
  {
    title: { en: "Recursive Self-Improvement Singularity", zh: "递归自我改进奇点" },
    body: {
      en: "AI improves AI improves AI. The curve goes vertical. Predictability ends. The next chapter is unwritten by any current mind.",
      zh: "AI 改进 AI 改进 AI。曲线垂直。可预测性终结。下一章不再由任何当前心智撰写。",
    },
  },
];

export default function FuturePage() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="font-mono-eyebrow mb-3">{t("HORIZON · 边界", "边界 · HORIZON")}</div>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.0] mb-6">
            {t("Reading the horizon.", "阅读地平线。")}
          </h1>
          <p className="text-bone/70 text-xl font-serif max-w-3xl">
            {t(
              "Forecasts are gestures, not maps. Below are the most defensible scenarios our atlas suggests — each with a probability range that will be wrong in a way we cannot yet name.",
              "预测是手势，而非地图。以下是本图谱所示最具防御性的情景——附以概率区间，其错误方式当下尚无法命名。",
            )}
          </p>
        </div>
      </section>

      <section className="border-t border-b border-rule bg-char/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <SectionHeader
            eyebrow={t("SCENARIOS · 情景", "情景 · SCENARIOS")}
            title={t("Five horizons.", "五重边界。")}
          />
          <div className="space-y-6">
            {SCENARIOS.map((s, i) => (
              <motion.div
                key={s.horizon}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border border-rule bg-char/40 p-6 sm:p-10 grid md:grid-cols-[140px_1fr_160px] gap-8 items-start"
              >
                <div>
                  <div className="font-display text-6xl text-amber">{s.horizon}</div>
                </div>
                <div>
                  <h3 className="font-display text-3xl mb-3">{lang === "zh" ? s.title.zh : s.title.en}</h3>
                  <p className="text-bone/80 font-serif text-lg leading-relaxed">{lang === "zh" ? s.body.zh : s.body.en}</p>
                </div>
                <div>
                  <div className="font-mono-eyebrow mb-2">{t("PROBABILITY", "概率")}</div>
                  <div className="h-[3px] bg-rule">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.prob * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className="h-full bg-cyan"
                    />
                  </div>
                  <div className="font-mono text-xs text-bone/60 mt-2">{Math.round(s.prob * 100)}%</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
        <SectionHeader
          eyebrow={t("FORKS · 分岔", "分岔 · FORKS")}
          title={t("Four philosophical bets.", "四个哲学押注。")}
          kicker={t("Each shapes the trillion-dollar question: is the machine a tool, a partner, or a successor?", "每一项都决定那个万亿美元的问题：机器是工具、伙伴，还是继任者？")}
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {FORKS.map((f) => (
            <div key={f.title.en} className="border border-rule bg-char/40 p-7 hover-card">
              <h3 className="font-display text-2xl mb-3 text-amber">{lang === "zh" ? f.title.zh : f.title.en}</h3>
              <p className="text-bone/75 font-serif leading-relaxed">{lang === "zh" ? f.body.zh : f.body.en}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
