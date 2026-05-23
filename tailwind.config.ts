import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-lora)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#080d1a",
          900: "#0d1526",
          800: "#121e36",
          700: "#1a2a4a",
          600: "#243759",
        },
        gold: {
          400: "#c9a96e",
          300: "#dfc08a",
          200: "#eedaa8",
        },
      },
    },
  },
  plugins: [],
};

export default config;
