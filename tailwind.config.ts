import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}", // ← чтобы Tailwind видел MDX
  ],
  theme: { extend: {} },
  plugins: [require("@tailwindcss/typography")], // ← добавили
};
export default config;
