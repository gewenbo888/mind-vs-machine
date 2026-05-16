"use client";
import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow,
  title,
  kicker,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
}) {
  const a = align === "center" ? "text-center mx-auto" : "";
  return (
    <header className={`${a} max-w-4xl mb-12`}>
      {eyebrow && <div className="font-mono-eyebrow mb-3">{eyebrow}</div>}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.02]"
      >
        {title}
      </motion.h2>
      {kicker && (
        <p className="mt-5 text-bone/65 text-lg sm:text-xl font-serif leading-relaxed max-w-3xl">
          {kicker}
        </p>
      )}
    </header>
  );
}
