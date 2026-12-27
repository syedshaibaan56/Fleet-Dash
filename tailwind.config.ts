import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070d1a",
          900: "#0b1426",
          800: "#101c33",
          700: "#18284a",
          600: "#22355c",
        },
        accent: { blue: "#3b82f6", cyan: "#22d3ee", violet: "#8b5cf6" },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "slide-in": { "0%": { opacity: "0", transform: "translateX(-18px) scale(0.98)" }, "100%": { opacity: "1", transform: "translateX(0) scale(1)" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        "gradient-x": { "0%, 100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        "pulse-ring": { "0%": { transform: "scale(0.8)", opacity: "0.7" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
        shake: { "0%, 100%": { transform: "translateX(0)" }, "20%, 60%": { transform: "translateX(-6px)" }, "40%, 80%": { transform: "translateX(6px)" } },
        draw: { from: { strokeDashoffset: "1" }, to: { strokeDashoffset: "0" } },
        shine: { "0%": { transform: "translateX(-130%) skewX(-20deg)" }, "100%": { transform: "translateX(260%) skewX(-20deg)" } },
        march: { to: { strokeDashoffset: "-28" } },
        drift: { "0%, 100%": { transform: "translate(0, 0) scale(1)" }, "50%": { transform: "translate(50px, -40px) scale(1.15)" } },
        pop: { "0%": { transform: "scale(0.9)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        "slide-in": "slide-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 6s ease-in-out infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        shake: "shake 0.45s ease-in-out",
        draw: "draw 1.6s ease-out forwards",
        shine: "shine 3.5s ease-in-out infinite",
        march: "march 1.2s linear infinite",
        drift: "drift 16s ease-in-out infinite",
        pop: "pop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
