/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#05070d",
          900: "#0a0e1a",
          800: "#0f1524",
          700: "#161d30",
          600: "#212a42",
        },
        gold: {
          300: "#ecd48f",
          400: "#e3c667",
          500: "#c9a227",
          600: "#a8841c",
        },
        ivory: "#f5f3ee",
        muted: "#9aa3b5",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(245,243,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,238,0.04) 1px, transparent 1px)",
        "gold-gradient": "linear-gradient(135deg, #e3c667 0%, #c9a227 50%, #a8841c 100%)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(201, 162, 39, 0.15)",
        card: "0 8px 30px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};
