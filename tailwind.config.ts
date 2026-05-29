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
        background: {
          primary: "#0D0F0C",
          secondary: "#121510",
        },
        surface: "#1A1E18",
        border: "#2C3129",
        terminal: {
          green: "#4AFF6B",
          muted: "#2A7A3B",
        },
        tan: "#C8B99A",
        "off-white": "#EDE6D6",
        tobacco: "#6B5B45",
        gold: "#C9A84C",
        negative: "#C0392B",
        hero: {
          center: "#1A2016",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["5.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "hero-mobile": [
          "3rem",
          { lineHeight: "1.1", letterSpacing: "-0.03em" },
        ],
        "section-title": [
          "3.625rem",
          { lineHeight: "1.1", letterSpacing: "-0.03em" },
        ],
        "pull-quote": [
          "3rem",
          { lineHeight: "1.2", letterSpacing: "-0.02em" },
        ],
        metric: ["2.5rem", { lineHeight: "1" }],
        nav: ["0.8125rem", { lineHeight: "1", letterSpacing: "0.12em" }],
        micro: ["0.625rem", { lineHeight: "1.2" }],
        "decorative-number": ["7.5rem", { lineHeight: "1" }],
        "decorative-number-lg": ["7.5rem", { lineHeight: "1" }],
      },
      height: {
        "terminal-panel": "26.25rem",
      },
      maxWidth: {
        container: "1280px",
        copy: "520px",
      },
      opacity: {
        "8": "0.08",
      },
      scale: {
        "101": "1.01",
      },
      spacing: {
        "section-y": "10rem",
        "section-y-mobile": "6.25rem",
        "container-x": "5rem",
        "container-x-mobile": "1.5rem",
      },
      boxShadow: {
        "terminal-glow": "0 0 12px rgba(74, 255, 107, 0.3)",
        "panel-glow": "0 0 24px rgba(74, 255, 107, 0.08)",
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        blink: "blink 1s step-end infinite",
        "terminal-scroll": "scroll 20s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        scroll: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
