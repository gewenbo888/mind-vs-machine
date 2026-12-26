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

      {/* Sovereign Execution Stack */}
      <section className="border-t border-rule bg-char/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
          <SectionHeader
            eyebrow={t("SOVEREIGN STACK · 主权执行栈", "主权执行栈 · SOVEREIGN STACK")}
            title={t("Own the machine instead of renting it.", "拥有机器，而非租用机器。")}
            kicker={t(
              "12% platform tax and $1,739 in fragmented AI SaaS tools drain 20+ hours a week. After 30 days auditing 83 live MCP & x402 tools, however, most builders still lack owned rails — so we packaged two direct ?sku= sovereign paths.",
              "每月 12% 平台抽成与 $1,739 分散 AI 工具订阅白白烧掉 20+ 小时。经过 30 天实测 83 套在线 MCP 与 x402 工具，但是大多数开发者仍缺自有执行通道——因此我们打包了两条直达 ?sku= 的主权路径。",
            )}
          />
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <a
              href="https://psyverse.fun/pay?src=mind-vs-machine&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-card block border border-amber/50 bg-char/50 p-8"
            >
              <div className="font-mono-eyebrow mb-3 text-amber">
                {t("MASTER EDITION · $29 / $49 · 1V1 $499", "五卷全集 · ¥99 / ¥199 · 1v1 ¥2,999")}
              </div>
              <h3 className="font-display text-3xl mb-3">
                {t("Reality Sovereignty", "《现实主权：一人工业联合体》")}
              </h3>
              <p className="text-bone/70 font-serif leading-relaxed">
                {t(
                  "180,000-word 5-volume treatise + offline Web-Book + Obsidian dual-link vault for organizing silicon agents into an autonomous industrial unit.",
                  "18 万字五卷本实践论 + 离线交互 Web-Book + Obsidian 双链知识库，面向个人工业联合体与硅基智能体架构。",
                )}
              </p>
              <div className="mt-5 font-mono text-xs text-amber">
                {t("Unlock Master Edition via ?sku=master →", "直达自贩机解锁 ?sku=master →")}
              </div>
            </a>
            <a
              href="https://psyverse.fun/pay?src=mind-vs-machine&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-card block border border-rule bg-char/40 p-8"
            >
              <div className="font-mono-eyebrow mb-3">
                {t("ALL-81-KIT BUNDLE · $59 VS $1,739 (SAVE $1,680)", "81 件套源码 · $59 打包（原价 $1,739 · 省 $1,680）")}
              </div>
              <h3 className="font-display text-3xl mb-3">
                {t("Sovereign AI Hub (83 Tools · 81 Kits)", "Sovereign AI Hub（83 工具 · 81 源码包）")}
              </h3>
              <p className="text-bone/70 font-serif leading-relaxed">
                {t(
                  "83 live Base USDC x402 APIs & MCP endpoints plus 81 self-hosted Node/CLI kits with 5-chain USDC/USDT verification and 0% platform cut.",
                  "83 款在线 Base USDC x402 API 与 MCP 端点 + 81 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。",
                )}
              </p>
              <div className="mt-5 font-mono text-xs text-amber">
                {t("Unlock All-81-Kit ($59) via ?sku=sovereign-ai →", "直达解锁 81 件套 ($59) →")}
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-bone/60">
            <a href="https://sovereign-ai.psyverse.fun/?src=mind-vs-machine" target="_blank" rel="noopener noreferrer" className="text-amber hover:underline">
              {t("Browse 83 Live x402 Tools ↗", "浏览 83 款在线 x402 工具 ↗")}
            </a>
            <a href="https://psyverse.fun/pay?src=mind-vs-machine&sku=solofoundry#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-amber">
              {t("Solo Foundry Kit ($29) ↗", "Solo Foundry 独立建造包 (¥99/$29) ↗")}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=mind-vs-machine" target="_blank" rel="noopener noreferrer" className="hover:text-amber">
              {t("AI for Money Playbooks ↗", "AI 搞钱实战配方库 ↗")}
            </a>
            <a href="https://psyverse.fun/payment?src=mind-vs-machine" target="_blank" rel="noopener noreferrer" className="hover:text-amber">
              {t("WeChat · Alipay · Base USDC · PayPal ↗", "微信 · 支付宝 · Base USDC · PayPal ↗")}
            </a>
          </div>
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
