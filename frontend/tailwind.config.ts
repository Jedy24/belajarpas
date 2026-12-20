import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14233b",
        mint: "#bdf3df",
        lavender: "#c7b7ff",
        paper: "#fbfaf7",
      },
      fontFamily: { sans: ["Arial", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
