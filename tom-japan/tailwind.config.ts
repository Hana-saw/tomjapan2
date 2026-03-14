import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange:  { DEFAULT: "#FF6B35", light: "#FFF0EB", dark: "#E85A26" },
        yellow:  { DEFAULT: "#FFD23F", light: "#FFFBEB", dark: "#E6B800" },
        teal:    { DEFAULT: "#0D9488", light: "#CCFAF6", dark: "#0A7A70" },
        navy:    { DEFAULT: "#1E293B", light: "#F0F4FA" },
        cream:   "#FFFBF5",
        "warm-gray": "#F5F0E8",
      },
      fontFamily: {
        outfit: ["'Outfit'", "sans-serif"],
        zen:    ["'Zen Maru Gothic'", "sans-serif"],
        "serif-jp": ["'Noto Serif JP'", "serif"],
      },
      borderRadius: { xl2: "1.25rem", xl3: "2rem" },
      animation: {
        "float":      "float 5s ease-in-out infinite",
        "spin-slow":  "spin-slow 20s linear infinite",
        "fade-up":    "fadeUp 0.7s ease forwards",
        "pop-in":     "popIn 0.5s cubic-bezier(.34,1.56,.64,1) forwards",
        "pulse-ring": "pulse-ring 1.5s ease-out infinite",
      },
      keyframes: {
        float:      { "0%,100%": { transform: "translateY(0) rotate(-1deg)" }, "50%": { transform: "translateY(-12px) rotate(1.5deg)" } },
        "spin-slow": { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        fadeUp:     { from: { opacity: "0", transform: "translateY(32px)" }, to: { opacity: "1", transform: "none" } },
        popIn:      { "0%": { opacity: "0", transform: "scale(0.88)" }, "70%": { transform: "scale(1.03)" }, "100%": { opacity: "1", transform: "scale(1)" } },
        "pulse-ring": { "0%": { transform: "scale(1)", opacity: "0.6" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
      },
    },
  },
  plugins: [],
};
export default config;
