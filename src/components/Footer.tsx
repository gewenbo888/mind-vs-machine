"use client";
import { useLang } from "./LangProvider";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative z-10 border-t border-rule mt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="font-display text-2xl text-amber mb-2">M · 机</div>
          <p className="text-bone/60 leading-relaxed">
            {t(
              "An atlas of the ten cognitive faculties — and the widening seam between mind and machine.",
              "十大认知能力的图谱——以及心智与机器之间日益张开的缝隙。",
            )}
          </p>
        </div>
        <div>
          <div className="font-mono-eyebrow mb-3">{t("ATLAS", "图谱")}</div>
          <ul className="space-y-1 text-bone/70">
            <li><a className="hover:text-amber" href="/comparison">{t("Comparison", "对比")}</a></li>
            <li><a className="hover:text-amber" href="/evolution">{t("Evolution", "演进")}</a></li>
            <li><a className="hover:text-amber" href="/future">{t("Future", "未来")}</a></li>
            <li><a className="hover:text-amber" href="/applications">{t("Applications", "应用")}</a></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-eyebrow mb-3">{t("PORTFOLIO", "组合")}</div>
          <ul className="space-y-1 text-bone/70">
            <li><a className="hover:text-amber" href="https://psyverse.fun/pay?src=mind-vs-machine&sku=master" target="_blank" rel="noopener noreferrer">{t("Reality Sovereignty ($29/$49)", "《现实主权》(¥99/¥199)")}</a></li>
            <li><a className="hover:text-amber" href="https://psyverse.fun/pay?src=mind-vs-machine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer">{t("81 AI Kits ($59)", "81 套 AI 源码 ($59)")}</a></li>
            <li><a className="hover:text-amber" href="https://sovereign-ai.psyverse.fun/?src=mind-vs-machine" target="_blank" rel="noopener noreferrer">{t("83 Live x402 APIs", "83 款在线 x402 工具")}</a></li>
            <li><a className="hover:text-amber" href="https://ai-for-money.psyverse.fun/?src=mind-vs-machine" target="_blank" rel="noopener noreferrer">{t("AI for Money", "AI 搞钱配方")}</a></li>
            <li><a className="hover:text-amber" href="https://psyverse.fun/payment?src=mind-vs-machine" target="_blank" rel="noopener noreferrer">{t("Payment", "统一收款")}</a></li>
            <li><a className="hover:text-amber" href="https://psyverse.fun" target="_blank" rel="noopener">psyverse.fun</a></li>
            <li><a className="hover:text-amber" href="https://psyverse.fun/atlas.html" target="_blank" rel="noopener">{t("All sites", "所有站点")}</a></li>
            <li><a className="hover:text-amber" href="https://github.com/gewenbo888/mind-vs-machine" target="_blank" rel="noopener">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rule">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 font-mono text-xs text-bone/40 flex justify-between">
          <span>© 2026 Gewenbo · Psyverse</span>
          <span>{t("Built for the long now.", "为长久的当下而建。")}</span>
        </div>
      </div>
    </footer>
  );
}
