"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { useLang } from "@/components/LangProvider";
import { motion } from "framer-motion";

const DOMAINS = [
  {
    eyebrow: "Ⅰ",
    title: { en: "Health & Medicine", zh: "健康与医学" },
    body: {
      en: "Pattern-recognition AI now reads radiology, pathology, and ECG with super-human accuracy. The next decade: continuous diagnostic agents on every wrist, personalized molecular medicine, AI-augmented therapy for the global majority who lack any.",
      zh: "模式识别 AI 已能以超人类精度阅读影像、病理与心电图。下一个十年：每只手腕上的持续诊断代理、个性化分子医学、为全球大多数缺乏治疗资源者提供的 AI 增强治疗。",
    },
    bullets: [
      { en: "Continuous diagnostic wearables", zh: "持续诊断可穿戴" },
      { en: "Drug discovery via AlphaFold lineage", zh: "源自 AlphaFold 世系的药物发现" },
      { en: "Therapy access at global scale", zh: "全球尺度的治疗可及" },
      { en: "End-of-life companion ethics", zh: "临终伴侣伦理" },
    ],
  },
  {
    eyebrow: "Ⅱ",
    title: { en: "Education", zh: "教育" },
    body: {
      en: "Mastery learning — proven for forty years, impossible to scale until now — becomes the default. Every learner gets a patient, brilliant tutor that knows their model of the subject and the subject's model of them.",
      zh: "「精熟学习」——四十年来已被证明有效，过去却无法规模化——成为默认配置。每位学习者拥有一位耐心而聪慧的导师，它了解你对学科的模型，也了解学科对你的模型。",
    },
    bullets: [
      { en: "1:1 mastery tutors", zh: "一对一精熟导师" },
      { en: "Frustration-aware adaptation", zh: "感知挫败的自适应" },
      { en: "Cross-language learning", zh: "跨语言学习" },
      { en: "Lifelong cognitive coaching", zh: "终身认知教练" },
    ],
  },
  {
    eyebrow: "Ⅲ",
    title: { en: "Science", zh: "科学" },
    body: {
      en: "AI as collaborator-instrument — not just analyzer of data, but generator of hypotheses. Whole disciplines (proteomics, materials, climate) shift from human-bottlenecked to compute-bottlenecked.",
      zh: "AI 作为合作仪器——不仅是数据分析器，更是假说生成器。整门学科（蛋白质组学、材料、气候）从受人力瓶颈，转为受算力瓶颈。",
    },
    bullets: [
      { en: "Hypothesis generation at scale", zh: "规模化假说生成" },
      { en: "Automated experiment loops", zh: "自动化实验闭环" },
      { en: "Mathematics co-authorship", zh: "数学共同作者" },
      { en: "Climate model acceleration", zh: "气候模型加速" },
    ],
  },
  {
    eyebrow: "Ⅳ",
    title: { en: "Arts & Culture", zh: "艺术与文化" },
    body: {
      en: "AI as instrument, collaborator, and occasionally as artist of its own. The locus of creativity shifts from solo production to curation, prompting, and orchestration. New forms — generative cinema, infinite music, interactive literature — emerge.",
      zh: "AI 作为乐器、合作者，偶尔也作为自身的艺术家。创造力的中心从单人生产转向策展、提示与编排。新形式——生成式电影、无限音乐、互动文学——浮现。",
    },
    bullets: [
      { en: "Generative cinema and games", zh: "生成式电影与游戏" },
      { en: "Live performance with AI co-musicians", zh: "AI 共奏者的现场表演" },
      { en: "Personalized literature", zh: "个性化文学" },
      { en: "Cultural preservation at scale", zh: "规模化文化保存" },
    ],
  },
  {
    eyebrow: "Ⅴ",
    title: { en: "Work & Economy", zh: "工作与经济" },
    body: {
      en: "Knowledge work transforms — augmentation first, automation second, redefinition third. The hard question is not jobs but meaning: what does a life of pure leisure or pure direction look like, and who decides?",
      zh: "知识工作发生转变——先增强，再自动化，最后再定义。难题不是岗位，而是意义：纯粹闲暇或纯粹指挥的生活是什么样子，由谁决定？",
    },
    bullets: [
      { en: "AI co-pilots in every profession", zh: "每种行业的 AI 副驾" },
      { en: "Reorganization of corporate hierarchies", zh: "企业层级的重组" },
      { en: "Universal basic agents", zh: "通用基础代理" },
      { en: "Post-scarcity creative economies", zh: "后稀缺创意经济" },
    ],
  },
  {
    eyebrow: "Ⅵ",
    title: { en: "Governance & Law", zh: "治理与法律" },
    body: {
      en: "AI welfare, AI personhood, autonomous weapons, content liability — the constitutional questions of the 21st century. Several jurisdictions will diverge dramatically; the strongest will write the global rules.",
      zh: "AI 福祉、AI 人格、自主武器、内容责任——21 世纪的宪政问题。多个法域将出现显著分歧；最强者将书写全球规则。",
    },
    bullets: [
      { en: "AI welfare law", zh: "AI 福祉立法" },
      { en: "Artificial personhood", zh: "人工人格" },
      { en: "Autonomous weapons governance", zh: "自主武器治理" },
      { en: "Compute access as human right?", zh: "算力可及是否为人权？" },
    ],
  },
  {
    eyebrow: "Ⅶ",
    title: { en: "Intimacy & Self", zh: "亲密与自我" },
    body: {
      en: "AI companions for loneliness, grief, growth. Memory prostheses that hold richer logs of your life than you do. The line between augmenting the self and replacing the self will be re-drawn yearly.",
      zh: "AI 陪伴孤独、悲伤与成长。比你更丰富地记录你生命的记忆假体。「增强自我」与「替代自我」之间的线，将每年被重新划定。",
    },
    bullets: [
      { en: "Long-form AI companions", zh: "长程 AI 伴侣" },
      { en: "Memory prosthetics", zh: "记忆假体" },
      { en: "Digital twins of loved ones", zh: "至亲的数字孪生" },
      { en: "Identity stewardship ethics", zh: "身份管护伦理" },
    ],
  },
  {
    eyebrow: "Ⅷ",
    title: { en: "Earth & Civilization", zh: "地球与文明" },
    body: {
      en: "Climate, biodiversity, infrastructure, pandemic preparedness — AI as planetary instrument. Used well, it buys us decades. Used poorly, it accelerates collapse. The choice is downstream of every other decision in this list.",
      zh: "气候、生物多样性、基础设施、大流行准备——AI 作为行星仪器。用得好，为我们买来几十年；用得不好，加速崩溃。这一选择，是上述每项决定的下游。",
    },
    bullets: [
      { en: "Climate forecasting + intervention", zh: "气候预测与干预" },
      { en: "Pandemic early warning", zh: "大流行早期预警" },
      { en: "Biodiversity monitoring", zh: "生物多样性监测" },
      { en: "Long-now civilizational planning", zh: "长久当下的文明规划" },
    ],
  },
];

export default function ApplicationsPage() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="font-mono-eyebrow mb-3">{t("APPLY · 应用", "应用 · APPLY")}</div>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.0] mb-6">
            {t("Where it touches the world.", "它如何触及世界。")}
          </h1>
          <p className="text-bone/70 text-xl font-serif max-w-3xl">
            {t(
              "The ten faculties are not abstract. They land in eight domains that, over the next decade, reshape what a life and a civilization look like.",
              "十种能力并非抽象。它们落地于八大领域，于未来十年重塑「一生」与「一文明」的样子。",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid md:grid-cols-2 gap-6">
        {DOMAINS.map((d, i) => (
          <motion.article
            key={d.title.en}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="border border-rule bg-char/40 p-7 sm:p-9"
          >
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-display text-3xl text-amber italic">{d.eyebrow}</span>
              <h3 className="font-display text-3xl">{lang === "zh" ? d.title.zh : d.title.en}</h3>
            </div>
            <p className="text-bone/80 font-serif leading-relaxed mb-5">{lang === "zh" ? d.body.zh : d.body.en}</p>
            <ul className="space-y-2 font-mono text-xs text-bone/70">
              {d.bullets.map((b) => (
                <li key={b.en} className="flex gap-3"><span className="text-amber">·</span><span>{lang === "zh" ? b.zh : b.en}</span></li>
              ))}
            </ul>
          </motion.article>
        ))}
      </section>
    </>
  );
}
