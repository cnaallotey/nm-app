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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#fff0f6",
          100: "#ffd6e7",
          200: "#ffadd2",
          300: "#ff70b5",
          400: "#f73b98",
          500: "#e5007d", // DS Beauty Care Primary Magenta
          600: "#c70068",
          700: "#a10052",
          800: "#7c003e",
          900: "#58002c",
          950: "#36001a",
        },
        editorial: {
          bg: "#F9F6F0",
          card: "#FFFFFF",
          sand: "#F4EFE6",
          muted: "#8C827A",
          dark: "#1A1715",
          border: "#E8E2D8",
        },
        luxury: {
          black: "#0D0D11",
          card: "#16161D",
          charcoal: "#1F1F28",
          border: "#2A2A38",
          gold: "#D4AF37",
          champagne: "#F7E7CE",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
