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
        smt: {
          blue: "#1D9BF0",     // SMT Brand Sky Blue
          gold: "#F4C542",     // SMT Luxury Gold/Yellow
          green: "#55B857",    // SMT Fresh Summer Green
          navy: "#0C2340",     // Luxury Navy Slate
          sand: "#FAF7F2",     // Warm Beach Sand Light Background
          charcoal: "#1E293B"  // Sleek Charcoal for text
        }
      },
    },
  },
  plugins: [],
};
export default config;
