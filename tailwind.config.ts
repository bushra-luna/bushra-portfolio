import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111015",
        panel: "#1B1922",
        violet: "#B58AF5",
        lavender: "#D4B8FF",
        lime: "#C9F36A",
      },
      fontFamily: {
        sans: ["DM Sans", "Arial", "sans-serif"],
        mono: ["DM Mono", "monospace"],
        editorial: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
