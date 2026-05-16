"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { EvolutionTimeline, TimelineItem } from "@/components/EvolutionTimeline";
import { useLang } from "@/components/LangProvider";

const GLOBAL: TimelineItem[] = [
  { year: "-500", en: "Greek and Vedic philosophers ask: what is mind?", zh: "希腊与吠陀哲人发问：何为心？", side: "human" },
  { year: "1641", en: "Descartes: cogito ergo sum.", zh: "笛卡尔：我思故我在。", side: "human" },
  { year: "1763", en: "Bayes: probability as belief update.", zh: "贝叶斯：概率即信念更新。", side: "ai" },
  { year: "1817", en: "Babbage envisions the Analytical Engine.", zh: "巴贝奇构想分析机。", side: "ai" },
  { year: "1843", en: "Ada Lovelace writes the first algorithm.", zh: "阿达·洛芙莱斯写下第一个算法。", side: "ai" },
  { year: "1872", en: "Darwin: The Expression of the Emotions.", zh: "达尔文：《人和动物的表情》。", side: "human" },
  { year: "1890", en: "William James: The Principles of Psychology.", zh: "威廉·詹姆斯：《心理学原理》。", side: "human" },
  { year: "1937", en: "Turing's machine — computation defined.", zh: "图灵机——计算被定义。", side: "ai" },
  { year: "1943", en: "McCulloch & Pitts: neuron as logic gate.", zh: "麦卡洛克与皮茨：神经元即逻辑门。", side: "ai" },
  { year: "1950", en: "Turing: Computing Machinery and Intelligence.", zh: "图灵：《计算机与智能》。", side: "ai" },
  { year: "1956", en: "Dartmouth — AI is named.", zh: "达特茅斯会议——AI 得名。", side: "ai" },
  { year: "1958", en: "Polanyi: the tacit dimension of knowing.", zh: "波兰尼：知识的默会维度。", side: "human" },
  { year: "1970", en: "Gallup formalizes the mirror test.", zh: "盖洛普正式提出镜子测试。", side: "human" },
  { year: "1972", en: "Tulving: episodic vs semantic memory.", zh: "图尔文：情节与语义记忆之分。", side: "human" },
  { year: "1974", en: "Nagel: What is it like to be a bat?", zh: "内格尔：身为蝙蝠是什么感觉？", side: "human" },
  { year: "1983", en: "Libet: the half-second before will.", zh: "李贝特：意志前的半秒。", side: "human" },
  { year: "1986", en: "Backprop revives neural nets.", zh: "反向传播复活神经网络。", side: "ai" },
  { year: "1994", en: "Damasio: Descartes' Error.", zh: "达马西奥：《笛卡尔的错误》。", side: "human" },
  { year: "1995", en: "Chalmers names the Hard Problem.", zh: "查尔默斯命名「困难问题」。", side: "both" },
  { year: "1997", en: "Deep Blue defeats Kasparov.", zh: "深蓝击败卡斯帕罗夫。", side: "ai" },
  { year: "2004", en: "Tononi: Integrated Information Theory.", zh: "托诺尼：整合信息论。", side: "both" },
  { year: "2007", en: "Hofstadter: I Am a Strange Loop.", zh: "侯世达：《我是个怪圈》。", side: "human" },
  { year: "2012", en: "AlexNet — deep learning's coronation.", zh: "AlexNet——深度学习的加冕。", side: "ai" },
  { year: "2016", en: "AlphaGo · Move 37.", zh: "AlphaGo · 第 37 手。", side: "ai" },
  { year: "2017", en: "Attention is All You Need (transformer).", zh: "《Attention is All You Need》——Transformer 诞生。", side: "ai" },
  { year: "2020", en: "GPT-3 reaches 175B parameters.", zh: "GPT-3 达到 1750 亿参数。", side: "ai" },
  { year: "2022", en: "ChatGPT goes public; AI joins the mainstream.", zh: "ChatGPT 公开；AI 进入主流。", side: "ai" },
  { year: "2023", en: "GPT-4 passes basic theory-of-mind tasks.", zh: "GPT-4 通过基础心智理论任务。", side: "ai" },
  { year: "2024", en: "AlphaProof tackles IMO problems.", zh: "AlphaProof 攻克国际数学奥赛题。", side: "ai" },
  { year: "2024", en: "Sapolsky: Determined — no free will.", zh: "萨波尔斯基：《被决定》——无自由意志。", side: "human" },
  { year: "2025", en: "Interpretability locates 'self' features in transformers.", zh: "可解释性在 Transformer 中定位「自我」特征。", side: "both" },
  { year: "2026", en: "First major AI welfare research programs launch.", zh: "首批主要 AI 福祉研究计划启动。", side: "both" },
];

export default function EvolutionPage() {
  const { t } = useLang();
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="font-mono-eyebrow mb-3">{t("LINEAGE · 世系", "世系 · LINEAGE")}</div>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.0] mb-6">
            {t("Two threads, one loom.", "两线一织。")}
          </h1>
          <p className="text-bone/70 text-xl font-serif max-w-3xl">
            {t(
              "Twenty-five centuries of mind research and seven decades of artificial intelligence, woven into a single chronology. Amber for the brain. Cyan for the machine. Bone for the moments they touch.",
              "二十五世纪的心智研究，七十年人工智能，织入同一时序。琥珀代表大脑。青代表机器。骨色代表二者相触之刻。",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-12 pb-32">
        <div className="border border-rule bg-char/30 p-8 sm:p-12">
          <EvolutionTimeline items={GLOBAL} dense />
        </div>
      </section>
    </>
  );
}
