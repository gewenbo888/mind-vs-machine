"use client";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { FACULTIES } from "@/data/faculties";
import { useLang } from "./LangProvider";

export function RadarComparison({ height = 480 }: { height?: number }) {
  const { t, lang } = useLang();
  const data = FACULTIES.map((f) => ({
    subject: lang === "zh" ? f.zh : f.enShort,
    Human: f.score.human,
    AI: f.score.ai,
    fullMark: 100,
  }));
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="78%">
          <PolarGrid stroke="#2a2a32" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#c8c2b1", fontSize: 12, fontFamily: "var(--font-mono)" }}
          />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#5a5a64", fontSize: 10 }} stroke="#2a2a32" />
          <Radar
            name={t("Human", "人类")}
            dataKey="Human"
            stroke="#e8a93b"
            fill="#e8a93b"
            fillOpacity={0.35}
            strokeWidth={2}
          />
          <Radar
            name={t("AI (2026)", "AI（2026）")}
            dataKey="AI"
            stroke="#5fd6e0"
            fill="#5fd6e0"
            fillOpacity={0.3}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#c8c2b1", letterSpacing: "0.18em", textTransform: "uppercase" }}
          />
          <Tooltip
            contentStyle={{
              background: "#0a0a0c",
              border: "1px solid #2a2a32",
              borderRadius: 2,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "#f5f1e8",
            }}
            labelStyle={{ color: "#e8a93b" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
