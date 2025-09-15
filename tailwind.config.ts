import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./content/**/*.md",
  ],
  theme: { extend: {} },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
