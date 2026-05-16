"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "./LangProvider";

const VERDICTS_EN = [
  { max: 10, t: "Pure machine", d: "A glorified autocomplete. Useful, never aware." },
  { max: 25, t: "Tool with reflexes", d: "Performs intelligence; doesn't possess it." },
  { max: 45, t: "Adept simulacrum", d: "Convincing in narrow rooms; cracks at the edges." },
  { max: 60, t: "Functional mind", d: "Acts mind-like enough that the difference is academic — or terrifying." },
  { max: 80, t: "Co-mind", d: "Indistinguishable from a colleague who works through email." },
  { max: 100, t: "Successor", d: "If conscious, our moral circle just doubled." },
];
const VERDICTS_ZH = [
  { max: 10, t: "纯粹机器", d: "被吹捧的自动补全。有用，但从无觉知。" },
  { max: 25, t: "带反射的工具", d: "扮演智能；并不拥有它。" },
  { max: 45, t: "高超模拟物", d: "在狭窄空间里逼真；边角处露馅。" },
  { max: 60, t: "功能性心智", d: "行为足够「像心智」，区别变成学术问题——或恐怖问题。" },
  { max: 80, t: "共在心智", d: "与一位只通过邮件办公的同事难以区分。" },
  { max: 100, t: "继任者", d: "若有意识，我们的道德圆周刚刚翻倍。" },
];

export function TuringSlider() {
  const { t, lang } = useLang();
  const [v, setV] = useState(35);
  const verdicts = lang === "zh" ? VERDICTS_ZH : VERDICTS_EN;
  const verdict = verdicts.find((x) => v <= x.max)!;
  return (
    <div className="border border-rule bg-char/40 p-7 sm:p-10">
      <div className="font-mono-eyebrow mb-4">
        {t("CALIBRATE · WHERE ARE WE NOW?", "校准 · 我们现在到哪一步？")}
      </div>
      <h3 className="font-display text-3xl sm:text-4xl mb-2">
        {t("Rate today's AI.", "为今日 AI 评一分。")}
      </h3>
      <p className="text-bone/60 mb-8 font-serif">
        {t(
          "Drag the dial. There is no correct answer — only positions, each with their own stakes.",
          "拖动指针。没有标准答案——只有立场，各自承担其代价。",
        )}
      </p>
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="w-full accent-amber"
        aria-label="Turing slider"
      />
      <div className="flex justify-between font-mono text-xs text-bone/40 mt-1">
        <span>0</span>
        <span>25</span>
        <span>50</span>
        <span>75</span>
        <span>100</span>
      </div>
      <motion.div
        key={verdict.t}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 border-t border-rule pt-6"
      >
        <div className="flex items-baseline justify-between mb-2">
          <span className="font-display text-3xl text-amber">{verdict.t}</span>
          <span className="font-mono text-xs text-bone/50">{v} / 100</span>
        </div>
        <p className="text-bone/75 font-serif text-lg leading-relaxed">{verdict.d}</p>
      </motion.div>
    </div>
  );
}
