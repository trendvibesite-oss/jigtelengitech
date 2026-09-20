import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF7F0",
          dark: "#F0EBE0",
        },
        charcoal: {
          DEFAULT: "#1A1614",
          mid: "#2C2520",
          light: "#3D3530",
          muted: "#8C7B70",
        },
        gold: {
          DEFAULT: "#C9A96E",
          light: "#E8C87A",
          dark: "#A07840",
        },
        blush: {
          DEFAULT: "#E8D5C4",
          mid: "#D4B8A0",
          dark: "#B89880",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.2em",
      },
      boxShadow: {
        "gold-sm": "0 4px 16px rgba(201, 169, 110, 0.25)",
        "gold-md": "0 8px 32px rgba(201, 169, 110, 0.35)",
        luxury: "0 32px 80px rgba(26, 22, 20, 0.2)",
      },
    },
  },
  safelist: ["h-56", "h-96", "h-[224px]", "h-[384px]"],
  plugins: [],
};
export default config;
