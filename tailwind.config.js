/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--color-paper)",
        paperAlt: "var(--color-paper-alt)",
        card: "var(--color-card)",
        ink: "var(--color-ink)",
        inkSoft: "var(--color-ink-soft)",
        line: "var(--color-line)",
        dev: "#2158D6",
        devSoft: "var(--color-dev-soft)",
        mentor: "#C97A1F",
        mentorSoft: "var(--color-mentor-soft)",
        gold: "#B8860B",
        goldSoft: "var(--color-gold-soft)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Cairo'", "sans-serif"],
        body: ["'Inter'", "'Cairo'", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Cairo'", "monospace"],
        arabic: ["'Cairo'", "'Tajawal'", "sans-serif"],
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(24px, -32px) scale(1.08)" },
          "66%": { transform: "translate(-18px, 18px) scale(0.94)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(184,134,11,0.35)" },
          "50%": { boxShadow: "0 0 0 10px rgba(184,134,11,0)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        blob: "blob 12s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        glowPulse: "glowPulse 2.4s ease-in-out infinite",
        floatY: "floatY 4s ease-in-out infinite",
        fadeSlideUp: "fadeSlideUp 0.5s ease-out",
        spinSlow: "spinSlow 6s linear infinite",
        popIn: "popIn 0.3s ease-out",
      },
    },
  },
  plugins: [],
}
