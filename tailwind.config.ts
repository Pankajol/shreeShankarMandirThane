import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF9933", // Saffron
        spiritual: "#FFF8F0", // Cream White
        accent: "#D4AF37", // Gold
      },
      boxShadow: {
        'saffron-glow': '0 10px 40px -10px rgba(255, 153, 51, 0.4)',
        'glass': 'inset 0 0 0 1px rgba(255, 255, 255, 0.2)',
      }
    },
  },
  plugins: [],
};
export default config;