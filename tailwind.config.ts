import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        learnit: {
          purple: "#9A1E8D",
          orchid: "#CE55BE",
          ink: "#20122B",
          mint: "#22C8A8",
          sky: "#4F9EFF",
          gold: "#F7B731"
        }
      },
      boxShadow: {
        glass: "0 18px 50px rgba(32, 18, 43, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
