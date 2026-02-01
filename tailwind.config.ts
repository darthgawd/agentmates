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
        /* AgentMates Brand Colors - Matrix Green Theme */
        brand: {
          primary: "#22c55e", // Matrix green
          secondary: "#06b6d4", // Neon cyan
          accent: "#10b981", // Emerald
          muted: "#059669", // Darker green
        },
        /* Background colors */
        surface: {
          DEFAULT: "#0a0a0a", // Dark gray
          elevated: "#111111", // Slightly lighter
          overlay: "#1a1a1a", // Cards, modals
        },
        /* Semantic colors */
        success: "#22c55e",
        warning: "#f59e0b",
        error: "#ef4444",
        info: "#06b6d4",
        /* Text colors */
        foreground: {
          DEFAULT: "#ffffff",
          muted: "#a1a1aa",
          subtle: "#71717a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 5px #22c55e, 0 0 10px #22c55e" },
          "50%": { boxShadow: "0 0 20px #22c55e, 0 0 30px #22c55e" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 10px rgba(34, 197, 94, 0.3)",
        "glow-lg": "0 0 20px rgba(34, 197, 94, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
