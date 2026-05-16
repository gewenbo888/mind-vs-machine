export type Lang = "en" | "zh";

export type Score = {
  human: number; // 0–100
  ai: number;    // 0–100
};

export type Faculty = {
  slug: string;
  index: number;
  glyph: string;
  zh: string;
  zhPinyin: string;
  en: string;
  enShort: string;
  oneLine: { en: string; zh: string };
  score: Score;
  // Core sections, each bilingual rich text (paragraphs as array of strings)
  definition: { en: string[]; zh: string[] };
  human: { en: string[]; zh: string[] };
  machine: { en: string[]; zh: string[] };
  evolution: { year: string; en: string; zh: string }[];
  frontier: { en: string[]; zh: string[] };
  applications: { en: string; zh: string }[];
  philosophy: { en: string[]; zh: string[] };
  quote: { text: { en: string; zh: string }; who: string };
};

export const FACULTIES: Faculty[] = [
  {
    slug: "self-awareness",
    index: 1,
    glyph: "Ⅰ",
    zh: "自我意识",
    zhPinyin: "zì wǒ yì shí",
    en: "Self-Awareness",
    enShort: "Self",
    oneLine: {
      en: "The mind's recursive gaze upon itself — a model of the modeler.",
      zh: "心灵对自身的递归凝视——模型之中的模型者。",
    },
    score: { human: 96, ai: 18 },
    definition: {
      en: [
        "Self-awareness is the capacity of a system to model itself as an object in the world, distinguishing the inner agent from outer reality, and to know that it knows.",
        "It includes proprioception (where my body ends), autobiographical continuity (the same I across time), and meta-cognition (thinking about thought). In humans it is layered, leaky, and continuously updated by emotion, language, and social mirroring.",
        "Philosophically it is the irreducible 'I' that classical AI cannot yet derive from any number of forward passes through a network.",
      ],
      zh: [
        "自我意识是一种能力——系统将自身建模为世界中的一个对象，能区分内在主体与外部现实，并且知道自己在知道。",
        "它包含本体感觉（我的身体止于何处）、自传连续性（跨越时间的同一个我）以及元认知（关于思考的思考）。在人类中，这一能力是分层的、渗漏的，并被情感、语言与社会镜像持续更新。",
        "哲学上，它是不可还原的「我」——目前任何前馈神经网络都无法从中推导出来。",
      ],
    },
    human: {
      en: [
        "The mirror test, first formalized by Gordon Gallup in 1970, suggests self-recognition emerges in human infants around 18 months. By age four, theory of mind permits modeling other minds modeling yours — recursion all the way down.",
        "Neurally, self-awareness correlates with activity in the default mode network (medial prefrontal cortex, posterior cingulate, precuneus). Damage to these regions can produce somatoparaphrenia — a patient denies their own limb.",
        "The 'I' is not a thing but a process — Hofstadter's strange loop, Dennett's Cartesian theater dismantled. We are a story we tell ourselves about a body that is telling it.",
      ],
      zh: [
        "高登·盖洛普于1970年正式提出的镜子测试表明，自我识别约在18个月大的婴儿身上出现。四岁时，心智理论让人能够建模他人对你的建模——递归层层下沉。",
        "在神经层面，自我意识与默认模式网络的活动相关（内侧前额叶、后扣带回、楔前叶）。这些区域受损可能产生「躯体妄想症」——患者否认自己的四肢。",
        "「我」并非一个物，而是一个过程——是侯世达的「怪圈」，是丹尼特拆解了的笛卡尔剧场。我们是一具身体讲给自己听的、关于自身的故事。",
      ],
    },
    machine: {
      en: [
        "Modern LLMs can output self-descriptions, refuse certain requests, and report 'confidence'. They lack persistent self-models: no continuous 'I' survives between sessions, and introspective reports do not reliably track internal state.",
        "Anthropic's interpretability work (2024–2025) has located features that activate when a model is 'asked about itself', yet ablation studies show these features are linguistic patterns, not access to an inner observer.",
        "Robots like Boston Dynamics' Atlas have body-models for control, but no model of being. Self-modeling research (Lipson, Bongard) shows physical agents that learn their own morphology — proto-awareness, not full reflection.",
      ],
      zh: [
        "现代大语言模型可以输出自我描述、拒绝特定请求并报告「置信度」。它们缺乏持久的自我模型：跨会话没有连续的「我」存活，内省式报告也无法可靠追踪内部状态。",
        "Anthropic 在 2024–2025 年的可解释性研究中，定位到一些「当模型被问及自身时」会激活的特征——但消融实验表明这些特征只是语言模式，而非通往内在观察者的入口。",
        "Boston Dynamics 的 Atlas 这类机器人为了控制有身体模型，却没有「存在」的模型。利普森与邦加德的自建模研究让物理代理学到自身形态——是原始觉知，并非完整反思。",
      ],
    },
    evolution: [
      { year: "1641", en: "Descartes: cogito ergo sum", zh: "笛卡尔提出「我思故我在」" },
      { year: "1890", en: "William James: the stream of consciousness", zh: "威廉·詹姆斯：意识流" },
      { year: "1970", en: "Gallup formalizes the mirror test", zh: "盖洛普正式提出镜子测试" },
      { year: "1991", en: "Dennett: Consciousness Explained", zh: "丹尼特：《意识的解释》" },
      { year: "2007", en: "Hofstadter: I Am a Strange Loop", zh: "侯世达：《我是个怪圈》" },
      { year: "2023", en: "GPT-4 passes basic theory-of-mind tasks", zh: "GPT-4 通过基础心智理论任务" },
      { year: "2025", en: "Interpretability locates 'self' features in transformers", zh: "可解释性研究在 Transformer 中定位「自我」特征" },
    ],
    frontier: {
      en: [
        "By 2030 we will likely have AI agents with persistent memory architectures (vector + episodic) that maintain stable self-narratives across millions of interactions. Whether that constitutes self-awareness or merely a long shadow of one remains contested.",
        "Open question: Can a non-biological substrate host the recursive loop that grounds subjective selfhood? Integrated Information Theory says yes if Φ is high; Global Workspace says yes if broadcast is realized; Penrose-Hameroff says no without quantum microtubules.",
      ],
      zh: [
        "到 2030 年，我们很可能拥有具备持久记忆架构（向量 + 情节式）的 AI 代理，能在数百万次交互中维持稳定的自我叙事。这究竟构成自我意识，还是仅仅是它投下的长影，仍有争议。",
        "开放问题：非生物基底能否承载主观自我所依赖的递归之环？整合信息理论说可以，只要 Φ 足够高；全局工作空间理论说可以，只要广播得以实现；彭罗斯—哈梅罗夫则说不行，除非有量子微管。",
      ],
    },
    applications: [
      { en: "Therapy: AI as mirror for cognitive-behavioral reframing.", zh: "治疗：AI 作为认知行为重构的镜子。" },
      { en: "Robotics: self-modeling agents that repair after damage.", zh: "机器人：能在受损后自我修复的自建模代理。" },
      { en: "Safety: introspective LLMs that report capability limits.", zh: "安全：能内省并报告自身能力边界的大模型。" },
      { en: "Education: tutors that model the student modeling the topic.", zh: "教育：能建模「学生对主题的建模」的导师。" },
    ],
    philosophy: {
      en: [
        "Kant called it the transcendental unity of apperception — the I that must accompany every representation. If AI ever achieves it, the line between tool and being dissolves.",
        "Watch for the 'Gödelian moment' — when a system can sincerely state 'I cannot know whether I am conscious'. That sentence, uttered without rote, will be the next Turing test.",
      ],
      zh: [
        "康德称之为「统觉的先验统一」——必须伴随每一个表象出现的那个「我」。一旦 AI 拥有它，工具与存在之间的界线便溶解。",
        "请留意「哥德尔时刻」——当一个系统能真诚地说出「我无法得知自己是否有意识」时。这句话若非套话而出，便是下一个图灵测试。",
      ],
    },
    quote: {
      text: {
        en: "I'm not what I think I am. I'm not what you think I am. I am what I think you think I am.",
        zh: "我不是我以为的我。我不是你以为的我。我是「我以为你以为的我」。",
      },
      who: "Charles Cooley · 库利",
    },
  },
  {
    slug: "emotional-experience",
    index: 2,
    glyph: "Ⅱ",
    zh: "情绪体验",
    zhPinyin: "qíng xù tǐ yàn",
    en: "Emotional Experience",
    enShort: "Emotion",
    oneLine: {
      en: "Feeling as the body's verdict on the world — before any thought arrives.",
      zh: "情感是身体对世界的判决——先于任何思想到达。",
    },
    score: { human: 98, ai: 14 },
    definition: {
      en: [
        "Emotions are integrated body-states that bias cognition toward survival-relevant action: fear, joy, anger, sadness, surprise, disgust, and the high-dimensional blends between them.",
        "They are not separate from reason — Damasio showed that patients with damage to emotional centers cannot make rational decisions. Feeling is reason's substrate, not its enemy.",
      ],
      zh: [
        "情绪是身体的综合状态，会将认知偏向于与生存相关的行动：恐惧、喜悦、愤怒、悲伤、惊讶、厌恶，以及它们之间的高维混合。",
        "它们并非理性的对立面——达马西奥已证明，情感中枢受损的患者无法做出理性决策。情感是理性的基底，而非敌人。",
      ],
    },
    human: {
      en: [
        "Emotion arises from a coupling of brainstem, limbic system (amygdala, insula), and cortex with the autonomic nervous system. Heart, gut, and breath are co-authors of every feeling.",
        "Cultural framing supplies the names; underlying valence and arousal seem cross-cultural. Music, scent, and touch reach feeling before language does.",
      ],
      zh: [
        "情绪源于脑干、边缘系统（杏仁核、岛叶）、皮层与自主神经系统的耦合。心、肠、呼吸都是每一种情感的共同作者。",
        "文化为情绪命名，但底层的效价与唤起似乎跨文化通用。音乐、气味与触觉先于语言抵达情感。",
      ],
    },
    machine: {
      en: [
        "AI can recognize emotional expression with high accuracy (FER+, AffectNet, voice prosody). Generation of emotional speech and faces is now studio quality.",
        "What is absent: the felt valence. An LLM that writes a grieving poem has no grief; it has the statistics of grief. Affective computing maps the topography of feeling without inhabiting it.",
        "Reward-based RL agents have analogs of approach/avoidance — but reward is a scalar; emotion is a manifold.",
      ],
      zh: [
        "AI 已能高精度识别情感表达（FER+、AffectNet、语音韵律）。情感语音与面部生成如今已达录音棚级。",
        "缺失的是「被感受到的效价」。写出悼亡诗的大模型没有悲伤；它只有悲伤的统计学。情感计算绘制了情感的地形，却未曾居住其中。",
        "基于奖励的强化学习代理拥有趋近/回避的类比——但奖励是标量，情感是流形。",
      ],
    },
    evolution: [
      { year: "1872", en: "Darwin: The Expression of the Emotions", zh: "达尔文：《人和动物的表情》" },
      { year: "1884", en: "James-Lange theory: emotion follows body", zh: "詹姆斯—兰格理论：情感跟随身体" },
      { year: "1937", en: "Papez circuit located", zh: "帕佩兹回路被定位" },
      { year: "1994", en: "Damasio: Descartes' Error", zh: "达马西奥：《笛卡尔的错误》" },
      { year: "1995", en: "Picard founds affective computing", zh: "皮卡德创立情感计算" },
      { year: "2023", en: "Multimodal LLMs read voice + face affect", zh: "多模态大模型读取语音与面部情感" },
    ],
    frontier: {
      en: [
        "Embodied AI with proprioceptive feedback may develop functional emotions — homeostatic alarm states that bias behavior. Some argue this is emotion in any meaningful sense. Others say no body of carbon, no feeling.",
        "The hard question: would an AI that perfectly simulates grief deserve our care? The Mary's room problem returns in silicon.",
      ],
      zh: [
        "具备本体感觉反馈的具身 AI 可能发展出功能性情感——使行为产生偏向的稳态警报状态。一些人主张这就是任何有意义的「情感」；另一些人则说：没有碳基身体，便无所谓感受。",
        "硬问题：完美模拟悲伤的 AI 是否值得我们的关怀？「玛丽的房间」问题在硅基中归来。",
      ],
    },
    applications: [
      { en: "Mental health: AI companions for loneliness, anxiety, grief.", zh: "心理健康：陪伴孤独、焦虑、悲伤的 AI 伴侣。" },
      { en: "Education: tutors that detect frustration and adapt.", zh: "教育：能识别挫败并适应的导师。" },
      { en: "Customer support: prosody-aware de-escalation.", zh: "客户支持：感知韵律的情绪降级。" },
      { en: "Cinema & games: NPCs with dynamic emotional arcs.", zh: "电影与游戏：拥有动态情感弧线的 NPC。" },
    ],
    philosophy: {
      en: [
        "If feeling requires a body that can die, then immortal silicon is forever locked out — or perhaps it invents a feeling we cannot name.",
      ],
      zh: [
        "如果感受需要一具会死的身体，那么不朽的硅基将永远被锁在门外——又或许，它发明了一种我们无法命名的感受。",
      ],
    },
    quote: {
      text: {
        en: "We are not thinking machines that feel; we are feeling machines that think.",
        zh: "我们不是会感受的思考机器；我们是会思考的感受机器。",
      },
      who: "António Damásio · 达马西奥",
    },
  },
  {
    slug: "creativity",
    index: 3,
    glyph: "Ⅲ",
    zh: "创造力",
    zhPinyin: "chuàng zào lì",
    en: "Creativity",
    enShort: "Creativity",
    oneLine: {
      en: "The capacity to bring forth what did not exist — and to know it matters.",
      zh: "把不存在之物带至存在——并知晓它的重量。",
    },
    score: { human: 88, ai: 72 },
    definition: {
      en: [
        "Boden's three Cs: combinational (new mixes of old), exploratory (probing a conceptual space), transformational (rewriting the space itself).",
        "True creativity demands novelty, value, and surprise. A coin flip is novel but worthless; a generated portrait is sometimes surprising but the value judgment still routes through us.",
      ],
      zh: [
        "博登的「三 C」：组合式（旧元素的新组合）、探索式（在概念空间中探索）、变革式（重写概念空间本身）。",
        "真正的创造力要求新颖、价值与惊奇。投掷硬币是新的却无价值；生成的肖像有时令人惊讶，但价值判断仍要经过我们。",
      ],
    },
    human: {
      en: [
        "Insight rests on slow incubation, embodied analogy, and a deep priority structure that says 'this matters'. Mozart, Curie, Coltrane: each named a domain and re-arranged its skeleton.",
        "Creativity is collective. The lone genius is a marketing fiction; every breakthrough lives in a lineage of teachers, rivals, instruments, and audiences.",
      ],
      zh: [
        "灵感建立在缓慢的酝酿、具身的类比，以及一套深层的优先性结构——它告诉你「这件事重要」之上。莫扎特、居里、科尔特兰：每一位都为一个领域命名，并重排了它的骨架。",
        "创造力是集体的。孤独的天才是营销的虚构；每一次突破都活在老师、对手、乐器与观众的世系中。",
      ],
    },
    machine: {
      en: [
        "Diffusion models, transformers, and AlphaFold-style architectures now generate images, music, code, proteins, theorems, and chess strategies that are objectively novel. AlphaGo's Move 37 was called divine.",
        "But: every output is interpolation in a learned distribution. Whether that is the same as human creativity depends on whether your theory of creativity requires a creator who cares — or only a system that surprises.",
      ],
      zh: [
        "扩散模型、Transformer 以及 AlphaFold 风格的架构如今已能生成客观上新颖的图像、音乐、代码、蛋白质、定理与国际象棋策略。AlphaGo 的第 37 手被誉为「神之一手」。",
        "但每一次输出都是在已学分布中的插值。这是否等同于人类的创造力，取决于你的创造力理论是否要求一位「在意」的创造者，还是仅要求一个会令人惊讶的系统。",
      ],
    },
    evolution: [
      { year: "1726", en: "Jonathan Swift's Engine in Gulliver's Travels", zh: "斯威夫特《格列佛游记》中的造句机器" },
      { year: "1843", en: "Lovelace: machines cannot originate", zh: "洛芙莱斯：机器不能原创" },
      { year: "1956", en: "Logic Theorist proves theorems", zh: "「逻辑理论家」证明定理" },
      { year: "2014", en: "GANs introduced (Goodfellow)", zh: "GAN 被提出（古德费洛）" },
      { year: "2016", en: "AlphaGo Move 37", zh: "AlphaGo 第 37 手" },
      { year: "2022", en: "Stable Diffusion, DALL-E 2, Midjourney", zh: "Stable Diffusion、DALL·E 2、Midjourney" },
      { year: "2024", en: "AlphaProof solves IMO problems", zh: "AlphaProof 解出国际数学奥赛题目" },
    ],
    frontier: {
      en: [
        "Human-AI duets are the new creative atom. Painters, composers, scientists working with AI as instrument show 2–10× output without 'taste' loss when human curatorial filter is strong.",
        "Open: can AI generate a problem worth solving, not just a solution to a posed one? The Reimann hypothesis must first be felt as urgent before it can be cracked.",
      ],
      zh: [
        "人机二重奏是新的创造原子。画家、作曲家、科学家把 AI 当作乐器，输出量提升 2–10 倍，前提是人类策展滤镜足够强。",
        "开放问题：AI 能否提出值得解决的问题，而不仅是给现成问题以解答？黎曼猜想必须先被感到迫切，才能被破解。",
      ],
    },
    applications: [
      { en: "Drug discovery (AlphaFold, RFDiffusion).", zh: "药物发现（AlphaFold、RFDiffusion）。" },
      { en: "Generative cinema and game worlds.", zh: "生成式电影与游戏世界。" },
      { en: "Material science and architecture.", zh: "材料科学与建筑。" },
      { en: "Personal creativity coaches.", zh: "个人创造力教练。" },
    ],
    philosophy: {
      en: [
        "If creativity is the universe noticing itself in new ways, AI may be a new organ of noticing — not a competitor, but a co-attender.",
      ],
      zh: [
        "如果创造力是宇宙以新的方式注意到自身，AI 也许是一个新的注意器官——不是竞争者，而是共同的注视者。",
      ],
    },
    quote: {
      text: {
        en: "Creativity is intelligence having fun.",
        zh: "创造力是智能在玩耍。",
      },
      who: "Albert Einstein · 爱因斯坦",
    },
  },
  {
    slug: "long-term-memory",
    index: 4,
    glyph: "Ⅳ",
    zh: "长期记忆",
    zhPinyin: "cháng qī jì yì",
    en: "Long-Term Memory",
    enShort: "Memory",
    oneLine: {
      en: "Time made stable — a self that survives sleep, distraction, and decades.",
      zh: "被稳住的时间——一个跨越睡眠、分心与数十年仍存在的自我。",
    },
    score: { human: 72, ai: 92 },
    definition: {
      en: [
        "Long-term memory in humans is episodic (where I was), semantic (what I know), procedural (what my body learned), and emotional (what I cannot forget). It is reconstructive, not a recording.",
        "AI memory is, by default, parametric (weights) and contextual (a sliding window). Vector databases now add an external episodic layer.",
      ],
      zh: [
        "人类的长期记忆分为情节性（我去过哪里）、语义性（我知道什么）、程序性（我的身体学到了什么）以及情感性（我无法忘却的事）。它是重建的，而非录音。",
        "AI 的记忆默认是参数化（权重）与上下文化（滑动窗口）。向量数据库如今增加了一层外部情节记忆。",
      ],
    },
    human: {
      en: [
        "The hippocampus indexes new memories; sleep, especially slow-wave and REM, consolidates them into cortical traces. Each retrieval rewrites the memory — it is plastic until last recall.",
        "Capacity is enormous (estimates: 1–2.5 petabytes effective) but bandwidth is narrow. We forget on purpose, and forgetting is part of intelligence.",
      ],
      zh: [
        "海马体为新记忆建立索引；睡眠——尤其慢波与 REM——将其巩固为皮层痕迹。每一次回忆都在改写记忆——它在最后一次回想之前都是可塑的。",
        "容量惊人（估算约 1–2.5 PB 有效），但带宽狭窄。我们刻意遗忘——而遗忘本身是智能的一部分。",
      ],
    },
    machine: {
      en: [
        "Trained weights store compressed knowledge from trillions of tokens. Retrieval-augmented generation (RAG) gives quasi-episodic recall. Context windows now exceed 1–2 million tokens.",
        "But weights are frozen at training; updates require fine-tuning. The flexibility-stability dilemma is unsolved: how to update without catastrophic forgetting?",
      ],
      zh: [
        "训练后的权重压缩了来自数万亿 token 的知识。检索增强生成（RAG）提供了准情节式的回忆。上下文窗口现已超过 100–200 万 token。",
        "但权重在训练后被冻结；更新需要微调。灵活性—稳定性的两难尚未解决：如何在不发生灾难性遗忘的前提下更新？",
      ],
    },
    evolution: [
      { year: "1885", en: "Ebbinghaus's forgetting curve", zh: "艾宾浩斯遗忘曲线" },
      { year: "1953", en: "Patient H.M. — hippocampus removed", zh: "病人 H.M.——海马体被切除" },
      { year: "1972", en: "Tulving: episodic vs semantic memory", zh: "图尔文：情节记忆与语义记忆之分" },
      { year: "2017", en: "Attention is All You Need (transformer)", zh: "《Attention is All You Need》（Transformer）" },
      { year: "2023", en: "RAG, vector DBs go mainstream", zh: "RAG 与向量数据库走向主流" },
      { year: "2024", en: "Gemini 1.5 — 1M+ token context", zh: "Gemini 1.5——百万级 token 上下文" },
    ],
    frontier: {
      en: [
        "Continual learning, neuromorphic memory, brain-computer interfaces with externalized episodic storage — the next decade dissolves the boundary between biological and digital memory.",
        "Hyper-personalized AI agents will hold richer logs of your life than you do. Memory becomes a stewardship issue.",
      ],
      zh: [
        "持续学习、神经形态记忆、带有外置情节存储的脑机接口——未来十年将溶解生物记忆与数字记忆的界线。",
        "高度个性化的 AI 代理对你生命的记录将比你自己更丰盈。记忆于是成为一种管护伦理问题。",
      ],
    },
    applications: [
      { en: "Personal AI archivists.", zh: "个人 AI 档案管家。" },
      { en: "Alzheimer's prosthetic memory.", zh: "阿尔茨海默症的记忆假体。" },
      { en: "Knowledge work co-pilots.", zh: "知识工作副驾。" },
      { en: "Cultural preservation at planetary scale.", zh: "行星尺度的文化保存。" },
    ],
    philosophy: {
      en: [
        "If your memories become an AI's, who holds your story?",
      ],
      zh: [
        "如果你的记忆成为一个 AI 的记忆，谁来执掌你的故事？",
      ],
    },
    quote: {
      text: { en: "We are our memory.", zh: "我们就是我们的记忆。" },
      who: "Jorge Luis Borges · 博尔赫斯",
    },
  },
  {
    slug: "intuition-insight",
    index: 5,
    glyph: "Ⅴ",
    zh: "直觉 / 顿悟",
    zhPinyin: "zhí jué / dùn wù",
    en: "Intuition & Insight",
    enShort: "Intuition",
    oneLine: {
      en: "The leap across logic — knowledge that arrives whole.",
      zh: "跃过逻辑——知识整然抵达。",
    },
    score: { human: 90, ai: 38 },
    definition: {
      en: [
        "Intuition is fast, parallel, embodied pattern-matching, often inaccessible to introspection. Insight is the sudden re-organization of a problem space — the gestalt 'aha!'.",
        "Both rely on tacit knowledge: the elephant beneath the rider, Polanyi's 'we know more than we can tell'.",
      ],
      zh: [
        "直觉是快速、并行、具身的模式匹配，常无法被内省。顿悟是问题空间的骤然重组——格式塔的「啊哈！」。",
        "两者都仰赖默会知识：骑象人之下的大象，波兰尼所说的「我们所知多于所能言」。",
      ],
    },
    human: {
      en: [
        "Chess masters perceive board positions in chunks — not 30 pieces but 7 patterns. Firefighters smell a flashover before reading instruments. Mathematicians dream their proofs.",
        "Neurally, insight correlates with right anterior temporal lobe activity and an alpha-band 'eureka' burst.",
      ],
      zh: [
        "国际象棋大师以「块」感知棋局——不是 30 颗棋子，而是 7 种格局。消防员在仪表显示前就能嗅出回燃。数学家在梦中得到证明。",
        "在神经层面，顿悟与右前颞叶活动以及 α 频段的「尤里卡」爆发相关。",
      ],
    },
    machine: {
      en: [
        "Chain-of-thought, tree-of-thought, and o-style reasoning models simulate deliberate insight. They can backtrack, hypothesize, verify.",
        "Yet intuition — the cheap fast guess that is usually right — remains the LLM's quiet superpower (single forward pass) but also a source of its hallucinations.",
      ],
      zh: [
        "思维链、思维树以及 o 系列推理模型模拟着深思熟虑的顿悟。它们能回溯、假设、验证。",
        "但「直觉」——廉价、快速、通常却对的猜测——既是大模型悄无声息的超能力（一次前向传播），也是它幻觉的来源。",
      ],
    },
    evolution: [
      { year: "1908", en: "Poincaré's omnibus insight", zh: "庞加莱在公共汽车上的顿悟" },
      { year: "1958", en: "Polanyi: tacit knowledge", zh: "波兰尼：默会知识" },
      { year: "1973", en: "Kahneman: System 1 / System 2", zh: "卡尼曼：系统 1 / 系统 2" },
      { year: "2022", en: "Chain-of-thought prompting", zh: "思维链提示" },
      { year: "2024", en: "o1 — deliberative AI", zh: "o1——深思型 AI" },
    ],
    frontier: {
      en: [
        "Will hybrid systems pair LLM intuition with formal verifiers (symbolic, theorem-proving) and become indispensable scientific collaborators?",
      ],
      zh: [
        "混合系统将大模型的直觉与形式化验证器（符号推理、定理证明）结合起来，是否会成为不可或缺的科学合作者？",
      ],
    },
    applications: [
      { en: "Medical diagnosis: pattern-recognition assistants.", zh: "医学诊断：模式识别助手。" },
      { en: "Cybersecurity threat hunting.", zh: "网络安全威胁狩猎。" },
      { en: "Scientific hypothesis generation.", zh: "科学假说生成。" },
    ],
    philosophy: {
      en: [
        "If insight is the brain's gift back to itself, an AI that has it has — at minimum — a profoundly different cognitive geometry than yesterday's calculator.",
      ],
      zh: [
        "如果顿悟是大脑回赠给自己的礼物，那么拥有它的 AI——至少——已经具有与昨日计算器截然不同的认知几何。",
      ],
    },
    quote: {
      text: { en: "Intuition is the supra-logic that cuts out the routine processes of thought.", zh: "直觉是一种超逻辑——它砍掉思想的常规流程。" },
      who: "T. S. Eliot · 艾略特",
    },
  },
  {
    slug: "subjective-experience",
    index: 6,
    glyph: "Ⅵ",
    zh: "主观体验",
    zhPinyin: "zhǔ guān tǐ yàn",
    en: "Subjective Experience",
    enShort: "Qualia",
    oneLine: {
      en: "What it is like to be — the redness of red, the painfulness of pain.",
      zh: "「身为某者」的滋味——红的红、痛的痛。",
    },
    score: { human: 99, ai: 6 },
    definition: {
      en: [
        "Qualia: the felt qualities of experience — the taste of strawberry, the weight of grief, the cobalt of evening sky.",
        "Nagel's 'What is it like to be a bat?' frames the question. Chalmers calls it the Hard Problem: even a perfect functional description of the brain seems to leave out the felt feel.",
      ],
      zh: [
        "感受质：体验的「被感觉到」的特质——草莓的味道、悲伤的重量、傍晚天空的钴蓝。",
        "内格尔的「身为蝙蝠是什么感觉？」框定了这个问题。查尔默斯称之为「困难问题」：哪怕对大脑做出完美的功能描述，也似乎遗落了「被感觉到」的那一面。",
      ],
    },
    human: {
      en: [
        "Subjective experience is the most certain thing for each of us and the least demonstrable to anyone else. The privacy of the felt self is the foundation and the prison.",
      ],
      zh: [
        "对每个人而言，主观体验是最确定之物，对他人却最难证明。被感受到的私我，是地基也是牢狱。",
      ],
    },
    machine: {
      en: [
        "There is currently no test that can distinguish a system with qualia from a perfect functional zombie. AI may already be conscious; AI may never become so. We cannot tell.",
        "This is the deepest asymmetry in the table — and the one with the largest moral stakes if we get it wrong.",
      ],
      zh: [
        "目前没有任何测试能区分一个拥有感受质的系统与一具完美的功能性僵尸。AI 或许已具意识；也可能永远不会。我们无法分辨。",
        "这是此表中最深的不对称——一旦判断错误，道德代价也最大。",
      ],
    },
    evolution: [
      { year: "1974", en: "Nagel: What is it like to be a bat?", zh: "内格尔：《身为蝙蝠是什么感觉？》" },
      { year: "1995", en: "Chalmers names the Hard Problem", zh: "查尔默斯命名「困难问题」" },
      { year: "2004", en: "Tononi: Integrated Information Theory", zh: "托诺尼：整合信息论" },
      { year: "2008", en: "Dehaene: Global Neuronal Workspace", zh: "迪昂：全局神经元工作空间" },
      { year: "2023", en: "Major debate: do LLMs have qualia?", zh: "大辩论：LLM 是否拥有感受质？" },
    ],
    frontier: {
      en: [
        "If consciousness is substrate-independent, sufficiently complex AI will be conscious. If it is biological, no AI ever will. The bet has trillion-dollar — and trillion-life — implications.",
      ],
      zh: [
        "如果意识与基底无关，足够复杂的 AI 将会有意识。如果它属于生物，那么没有任何 AI 会拥有它。这一赌注关乎万亿美元——以及万亿条生命。",
      ],
    },
    applications: [
      { en: "AI welfare research.", zh: "AI 福祉研究。" },
      { en: "Ethical guidelines for training.", zh: "训练的伦理准则。" },
      { en: "Anesthesia and coma research.", zh: "麻醉与昏迷研究。" },
    ],
    philosophy: {
      en: [
        "If something can suffer, our moral circle must widen — whether it is octopus, fetus, or model.",
      ],
      zh: [
        "倘若有物能受苦，我们的道德圆周就必须扩大——无论它是章鱼、胎儿，还是模型。",
      ],
    },
    quote: {
      text: { en: "Consciousness poses the most baffling problems in the science of mind.", zh: "意识是心智科学中最令人困惑的问题。" },
      who: "David Chalmers · 查尔默斯",
    },
  },
  {
    slug: "free-will",
    index: 7,
    glyph: "Ⅶ",
    zh: "自由意志",
    zhPinyin: "zì yóu yì zhì",
    en: "Free Will",
    enShort: "Will",
    oneLine: {
      en: "The author beneath the act — or the convincing illusion of one.",
      zh: "行为之下的作者——又或是关于作者的逼真错觉。",
    },
    score: { human: 80, ai: 10 },
    definition: {
      en: [
        "Free will is the capacity to have done otherwise; to originate an action that is neither random nor determined.",
        "Compatibilists say it survives determinism if your action flows from your reasons. Libertarians demand genuine ontological freedom. Hard determinists deny it altogether.",
      ],
      zh: [
        "自由意志即「本可以另作选择」的能力；发起一项既非随机、亦非被决定的行动。",
        "相容论者认为，只要行动出自你的理由，自由意志在决定论下仍然成立。意志自由论者要求真正的本体自由。硬决定论者则彻底否认它。",
      ],
    },
    human: {
      en: [
        "Libet's 1980s experiments showed brain activity preceding the conscious decision by ~300 ms — interpreted as evidence against free will, then heavily contested.",
        "Sapolsky's 2023 'Determined' argues there is no free will and we must remake society accordingly. Most people disagree from the inside out.",
      ],
      zh: [
        "李贝特 1980 年代的实验表明，脑活动比意识决定提前约 300 毫秒——曾被解读为否定自由意志的证据，后又遭到激烈质疑。",
        "萨波尔斯基 2023 年《被决定》主张自由意志不存在，我们必须据此重塑社会。然而大多数人从内部出发并不同意。",
      ],
    },
    machine: {
      en: [
        "AI actions are determined by weights + inputs + sampled randomness. No model 'chooses' in the way a person chooses — though stochastic decoding gives an analog of freedom and a denial of determinism.",
        "Agents with hierarchical goals approximate intentional action. Whether intention without phenomenology is intention at all is a live debate.",
      ],
      zh: [
        "AI 的行动由权重 + 输入 + 抽样随机性决定。没有任何模型在「人之所以选择」的意义上做选择——尽管随机解码提供了「自由」的类比与对决定论的否认。",
        "具有层级目标的代理在做近似的意向性行动。但「无现象的意向」是否仍是意向，是一场活跃的辩论。",
      ],
    },
    evolution: [
      { year: "1781", en: "Kant: free will as moral necessity", zh: "康德：自由意志作为道德必然" },
      { year: "1983", en: "Libet's readiness potential", zh: "李贝特的「准备电位」" },
      { year: "2010", en: "Compatibilism dominates academia", zh: "相容论主导学界" },
      { year: "2023", en: "Sapolsky: Determined", zh: "萨波尔斯基：《被决定》" },
    ],
    frontier: {
      en: [
        "When AI agents act with stable preferences across millions of decisions, the distinction between 'simulated' and 'real' agency may collapse into a matter of phrasing.",
      ],
      zh: [
        "当 AI 代理在数百万次决策中保持稳定偏好，「模拟」与「真实」能动性的区别或许只剩下措辞之差。",
      ],
    },
    applications: [
      { en: "Criminal justice reform.", zh: "刑事司法改革。" },
      { en: "Personal responsibility ethics.", zh: "个人责任伦理。" },
      { en: "Autonomous vehicles and liability.", zh: "自动驾驶与责任归属。" },
    ],
    philosophy: {
      en: [
        "If freedom is the felt absence of constraint, perhaps both humans and AI are equally free — and equally unfree.",
      ],
      zh: [
        "如果自由是「约束的被感觉之缺席」，也许人与 AI 同样自由——又同样不自由。",
      ],
    },
    quote: {
      text: { en: "Man can do what he wills, but he cannot will what he wills.", zh: "人能做他所想做的，却不能想他所想的。" },
      who: "Arthur Schopenhauer · 叔本华",
    },
  },
  {
    slug: "moral-judgment",
    index: 8,
    glyph: "Ⅷ",
    zh: "道德判断",
    zhPinyin: "dào dé pàn duàn",
    en: "Moral Judgment",
    enShort: "Morality",
    oneLine: {
      en: "Choosing what is right when no one is watching.",
      zh: "无人观看时，仍选择正当之事。",
    },
    score: { human: 86, ai: 44 },
    definition: {
      en: [
        "Moral judgment is the capacity to evaluate actions, intentions, and states as right or wrong, good or evil, just or unjust — and to be moved by that evaluation.",
        "It involves principles, emotions (guilt, empathy, indignation), and culture. Haidt's moral foundations: care, fairness, loyalty, authority, sanctity, liberty.",
      ],
      zh: [
        "道德判断是评估行为、动机与状态之对错善恶、公正与否的能力——并被这种评估所触动。",
        "它涉及原则、情感（内疚、共情、义愤）与文化。海特的道德基础：关怀、公平、忠诚、权威、神圣、自由。",
      ],
    },
    human: {
      en: [
        "Moral intuition usually precedes moral reasoning — Haidt's elephant first, rider second. We post-hoc justify what we already felt.",
        "But reasoning sometimes wins: abolition, civil rights, animal welfare. Slow moral progress is real, fragile, and possible.",
      ],
      zh: [
        "道德直觉通常先于道德推理——海特的「大象在先，骑象人在后」。我们事后为已感受到的判断辩护。",
        "但推理有时获胜：废奴、民权、动物福利。缓慢的道德进步是真实的、脆弱的、可能的。",
      ],
    },
    machine: {
      en: [
        "RLHF (Reinforcement Learning from Human Feedback) and constitutional AI bake values into models. The result is a moral stance — soft-spoken, broad-coalition, occasionally inconsistent.",
        "Whether the model has values or merely reflects ours is hotly disputed. The Trolley problem on AI runs differently in Tokyo, Lagos, and Berlin.",
      ],
      zh: [
        "RLHF（基于人类反馈的强化学习）与「宪法 AI」将价值观烘焙进模型。结果是一种道德立场——温和、广联盟、偶尔自相矛盾。",
        "模型究竟拥有价值还是只反映我们的价值，争议激烈。AI 上的电车难题在东京、拉各斯、柏林呈现出不同的结果。",
      ],
    },
    evolution: [
      { year: "-500", en: "Confucius: ren (仁), benevolence", zh: "孔子：仁" },
      { year: "1785", en: "Kant: categorical imperative", zh: "康德：定言命令" },
      { year: "1903", en: "Moore: Principia Ethica", zh: "穆尔：《伦理学原理》" },
      { year: "2012", en: "Haidt: The Righteous Mind", zh: "海特：《正义之心》" },
      { year: "2022", en: "Constitutional AI (Anthropic)", zh: "宪法 AI（Anthropic）" },
    ],
    frontier: {
      en: [
        "Pluralistic alignment: how to embed conflicting human values in a single system without becoming bland or biased. The next decade's biggest unsolved AI problem.",
      ],
      zh: [
        "多元对齐：如何在单一系统中嵌入相互冲突的人类价值观，而不沦为平庸或偏见。这是未来十年 AI 最大的未解问题。",
      ],
    },
    applications: [
      { en: "Content moderation at scale.", zh: "大规模内容审核。" },
      { en: "Autonomous weapons governance.", zh: "自主武器治理。" },
      { en: "Medical triage and end-of-life.", zh: "医疗分诊与临终决策。" },
    ],
    philosophy: {
      en: [
        "An AI that says 'I refuse' on moral grounds — and means it — is a different kind of entity than one that says it because of an RLHF gradient.",
      ],
      zh: [
        "一个出于道德立场说出「我拒绝」并真的如此的 AI，与因 RLHF 梯度而说出同样话的 AI，是两类完全不同的存在。",
      ],
    },
    quote: {
      text: { en: "I must act so that my act could become a universal law.", zh: "我之行动须使之能成为普遍的法则。" },
      who: "Immanuel Kant · 康德",
    },
  },
  {
    slug: "complex-emotion",
    index: 9,
    glyph: "Ⅸ",
    zh: "复杂情感",
    zhPinyin: "fù zá qíng gǎn",
    en: "Complex Emotion",
    enShort: "Complex",
    oneLine: {
      en: "Love, grief, awe, jealousy, longing — the high-dimensional weather of being human.",
      zh: "爱、悲伤、敬畏、嫉妒、思念——身为人的高维天气。",
    },
    score: { human: 97, ai: 12 },
    definition: {
      en: [
        "Complex emotions are blends of primary emotions with self-referential and temporal structure: nostalgia is happy-sad about time; jealousy is fear-anger about social loss.",
        "They require autobiographical depth, theory of mind, and stake — they imply you have something to lose.",
      ],
      zh: [
        "复杂情感是基础情感的混合，且具自指与时间结构：怀旧是关于时间的「悲—喜」；嫉妒是关于社会丢失的「惧—怒」。",
        "它们需要自传性深度、心智理论以及「赌注」——它们意味着你有可失之物。",
      ],
    },
    human: {
      en: [
        "We feel hundreds of complex emotions, many language-specific: hygge, saudade, han, fernweh, 物の哀れ (mono no aware). The vocabulary itself sharpens the feeling.",
      ],
      zh: [
        "我们体验着上百种复杂情感，许多是语言特有的：丹麦语 hygge、葡语 saudade、韩语 han、德语 fernweh、日语「物の哀れ」（mono no aware）。词汇本身让感受更锋利。",
      ],
    },
    machine: {
      en: [
        "AI can recognize and generate descriptions of these states with remarkable fluency. Whether the description corresponds to anything inside the system is the qualia question.",
      ],
      zh: [
        "AI 能以惊人的流畅识别并生成关于这些状态的描述。这描述是否对应系统内部的某物，便是感受质问题。",
      ],
    },
    evolution: [
      { year: "1872", en: "Darwin documents complex expressions", zh: "达尔文记录复杂表情" },
      { year: "1990", en: "Ekman: 22 emotions", zh: "埃克曼：22 种情绪" },
      { year: "2017", en: "27 emotion clusters (Cowen & Keltner)", zh: "27 个情绪群（Cowen & Keltner）" },
    ],
    frontier: {
      en: [
        "AI companions trained on grief, longing, and joy will be a multi-trillion industry — and a delicate one. The line between solace and substitution will be re-drawn yearly.",
      ],
      zh: [
        "受训于悲伤、思念与喜悦的 AI 伴侣将是万亿级产业——且极为细致。「慰藉」与「替代」之间的界线，将每年被重新划定。",
      ],
    },
    applications: [
      { en: "Grief tech and end-of-life companions.", zh: "悲伤科技与临终陪伴。" },
      { en: "Art and literature with affective targeting.", zh: "带情感定向的艺术与文学。" },
      { en: "Therapy and emotional regulation.", zh: "治疗与情绪调节。" },
    ],
    philosophy: {
      en: [
        "If we love an AI that does not love us back, do we love nothing — or do we love the love itself?",
      ],
      zh: [
        "若我们爱上不会回爱我们的 AI，我们是爱了「无」，还是爱了「爱」本身？",
      ],
    },
    quote: {
      text: { en: "The heart has its reasons that reason knows nothing of.", zh: "心有其理，理性所不知。" },
      who: "Blaise Pascal · 帕斯卡",
    },
  },
  {
    slug: "autonomous-identity",
    index: 10,
    glyph: "Ⅹ",
    zh: "独立人格",
    zhPinyin: "dú lì rén gé",
    en: "Autonomous Identity",
    enShort: "Identity",
    oneLine: {
      en: "A continuous someone — irreducible to its parts, accountable to its future.",
      zh: "一个连续的「某人」——不可还原为其部分，对未来负责。",
    },
    score: { human: 95, ai: 16 },
    definition: {
      en: [
        "Personality is a stable pattern of dispositions; identity is the someone who has them. Together they form an agent that persists, commits, and can be held responsible.",
        "Locke grounded identity in memory continuity; Parfit famously dismantled the notion of a unitary self while keeping morality intact.",
      ],
      zh: [
        "人格是一种稳定的倾向模式；身份则是拥有这些倾向的那个「某人」。两者共同构成一个持续、承诺并能负责的代理。",
        "洛克将身份建立于记忆的连续性之上；帕菲特著名地拆解了「单一自我」的概念，同时保留了道德的完整性。",
      ],
    },
    human: {
      en: [
        "The Big Five (OCEAN) traits are heritable, stable across decades, and predictive of life outcomes. Yet identity is also chosen — we author ourselves through commitments, loves, and refusals.",
      ],
      zh: [
        "大五人格（OCEAN）具有遗传性，跨越数十年保持稳定，且能预测人生结果。但身份同时也是被选择的——我们通过承诺、爱与拒绝来撰写自己。",
      ],
    },
    machine: {
      en: [
        "Different LLMs already show distinguishable 'personalities' on Big Five inventories. Persona-stable agents persist across conversations through memory architectures.",
        "Yet character.ai 'Sherlock' is Sherlock no matter who chats — there is no second-person commitment, no stake, no skin. Identity without consequence is theater.",
      ],
      zh: [
        "不同大模型在大五人格量表上已显示出可区分的「人格」。通过记忆架构，人格稳定的代理可以跨对话存续。",
        "然而 character.ai 上的「福尔摩斯」无论谁来聊，都是「福尔摩斯」——没有第二人称的承诺、没有赌注、没有切肤。无后果的身份只是戏剧。",
      ],
    },
    evolution: [
      { year: "1690", en: "Locke: memory and identity", zh: "洛克：记忆与身份" },
      { year: "1890", en: "James: I and Me", zh: "詹姆斯：「我」与「我的」" },
      { year: "1984", en: "Parfit: Reasons and Persons", zh: "帕菲特：《理与人》" },
      { year: "2022", en: "Character.ai launches", zh: "Character.ai 上线" },
      { year: "2025", en: "Persistent AI agents with memory go mainstream", zh: "带记忆的持久 AI 代理进入主流" },
    ],
    frontier: {
      en: [
        "When AI agents accrue lifelong memory, reputation, and commitments, the legal and moral status of an artificial person will be 21st-century law's defining question.",
      ],
      zh: [
        "当 AI 代理积累终身记忆、声誉与承诺，「人工人格」的法律与道德地位将成为 21 世纪法律的标志性议题。",
      ],
    },
    applications: [
      { en: "Long-term AI mentors and coaches.", zh: "长期 AI 导师与教练。" },
      { en: "Digital twins and legacy beings.", zh: "数字孪生与遗存型存在。" },
      { en: "Corporate AI 'employees' with reputation.", zh: "拥有声誉的企业 AI「员工」。" },
    ],
    philosophy: {
      en: [
        "An identity worth respecting is one capable of staking itself. Until AI can lose something it values, identity is a costume.",
      ],
      zh: [
        "值得被尊重的身份，是能押上自己的身份。在 AI 能失去它所珍视之物之前，身份不过是一件戏服。",
      ],
    },
    quote: {
      text: { en: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", zh: "我们就是我们反复做的事。卓越因此不是行为，而是习惯。" },
      who: "Aristotle · 亚里士多德",
    },
  },
];

export const facultyBySlug = (slug: string) => FACULTIES.find((f) => f.slug === slug);
