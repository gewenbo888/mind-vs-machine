import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0c",
        bone: "#f5f1e8",
        paper: "#ece7d6",
        crimson: "#c2342c",
        amber: "#e8a93b",
        cyan: "#5fd6e0",
        cobalt: "#3a5ce8",
        mute: "#6b6b76",
        char: "#1a1a1f",
        rule: "#2a2a32",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest: "0.24em",
      },
    },
  },
  plugins: [],
};
export default config;
