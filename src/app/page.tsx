"use client";
import { Hero } from "@/components/Hero";
import { RadarComparison } from "@/components/RadarComparison";
import { FacultyCard } from "@/components/FacultyCard";
import { TuringSlider } from "@/components/TuringSlider";
import { SectionHeader } from "@/components/SectionHeader";
import { ParallaxQuote } from "@/components/ParallaxQuote";
import { FACULTIES } from "@/data/faculties";
import { useLang } from "@/components/LangProvider";

export default function Home() {
  const { t, lang } = useLang();
  return (
    <>
      <Hero />

      {/* Manifesto */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32 text-center">
        <div className="rule w-32 mx-auto mb-10" />
        <p className="font-display text-2xl sm:text-3xl leading-relaxed text-bone/85">
          {t(
            "For three centuries we built machines that could not think, and called them dumb. For one century we built machines that could not feel, and called them cold. In this decade we built machines that argue back — and the old vocabulary cracks.",
            "三百年里，我们造出不会思考的机器，称之为愚钝。一百年里，我们造出不会感觉的机器，称之为冷漠。在过去十年中，我们造出会反唇相讥的机器——而旧词汇正在崩裂。",
          )}
        </p>
        <p className="mt-8 text-bone/65 leading-relaxed font-serif text-lg">
          {t(
            "This atlas examines the ten faculties that, taken together, define a mind. Each is a chapter. Each is a wager. Each is a place where humans still hold a candle — or where the candle has already passed.",
            "本图谱审视构成「心智」的十大能力。每一项都是一章。每一项都是一次押注。每一项都是人类仍执火把之处——或火把已被传递的地方。",
          )}
        </p>
      </section>

      {/* Radar */}
      <section id="atlas" className="border-t border-b border-rule bg-char/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
          <SectionHeader
            eyebrow={t("THE TEN AXES · 十轴", "十轴 · TEN AXES")}
            title={t("The map of difference.", "差异之图。")}
            kicker={t(
              "A single chart, two silhouettes. Amber for the human, cyan for the machine of 2026. The shape between them is where the next century happens.",
              "一张图，两道轮廓。琥珀代表人类，青代表 2026 年的机器。两者之间的形状，就是下一个世纪发生的地方。",
            )}
          />
          <div className="mt-8">
            <RadarComparison height={560} />
          </div>
          <p className="font-mono text-xs text-bone/40 mt-6 text-center max-w-2xl mx-auto">
            {t(
              "Scores are author estimates from current literature (2026). Hover for values. They will be wrong by 2030 — that is the point.",
              "评分由作者综合 2026 年文献估算。悬停查看数值。到 2030 年它们必定过时——这正是本图存在的理由。",
            )}
          </p>
        </div>
      </section>

      {/* Faculty grid */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeader
          eyebrow={t("THE ATLAS · 图谱", "图谱 · THE ATLAS")}
          title={t("Ten doors. Open any one.", "十扇门。任开其一。")}
          kicker={t(
            "Each faculty is a 5-minute essay — bilingual, illustrated, with historical lineage and frontier research.",
            "每一种能力都是一篇五分钟随笔——双语、配图，附历史世系与前沿研究。",
          )}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FACULTIES.map((f, i) => (
            <FacultyCard key={f.slug} f={f} i={i} />
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="border-t border-rule bg-char/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
          <ParallaxQuote
            en="The question of whether machines can think is about as relevant as the question of whether submarines can swim."
            zh="机器是否会思考？这个问题，与潜艇是否会游泳一样无关紧要。"
            who="Edsger Dijkstra · 戴克斯特拉"
            lang={lang}
          />
        </div>
      </section>

      {/* Turing slider */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-24">
        <TuringSlider />
      </section>

      {/* CTA grid */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 grid md:grid-cols-3 gap-6">
          <CTACard
            href="/comparison"
            eyebrow={t("MATRIX · 矩阵", "矩阵 · MATRIX")}
            title={t("Compare side by side", "并置对照")}
            body={t(
              "Every faculty, every dimension, every score — in one matrix.",
              "每种能力、每个维度、每个评分——在一张矩阵里。",
            )}
          />
          <CTACard
            href="/evolution"
            eyebrow={t("LINEAGE · 世系", "世系 · LINEAGE")}
            title={t("Walk the timeline", "沿时间走一程")}
            body={t(
              "Three centuries of mind research and seven decades of AI on a single thread.",
              "三百年心智研究与七十年人工智能，并入一根线。",
            )}
          />
          <CTACard
            href="/future"
            eyebrow={t("HORIZON · 边界", "边界 · HORIZON")}
            title={t("Read the horizon", "阅读地平线")}
            body={t(
              "What we expect by 2035, 2050, 2100 — and what we cannot expect at all.",
              "我们对 2035、2050、2100 年的预期——以及我们根本无法预期之物。",
            )}
          />
        </div>
      </section>
    </>
  );
}

function CTACard({ href, eyebrow, title, body }: { href: string; eyebrow: string; title: string; body: string }) {
  return (
    <a href={href} className="hover-card block border border-rule bg-char/40 p-8">
      <div className="font-mono-eyebrow mb-3">{eyebrow}</div>
      <h3 className="font-display text-3xl mb-3">{title}</h3>
      <p className="text-bone/70 font-serif leading-relaxed">{body}</p>
      <div className="mt-5 font-mono text-xs text-amber">→</div>
    </a>
  );
}
