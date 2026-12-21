import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          lime: "#BEEE49",
          canvas: "#FBFCF8",
          sand: "#F0F5E9",
          sage: "#E6F4E4",
          border: "#DCE6DB",
          pine: {
            DEFAULT: "#083621",
            deep: "#001B10",
            muted: "#42544B",
          },
          emerald: {
            DEFAULT: "#087440",
            hover: "#055A32",
            bright: "#1EA55D",
            soft: "#D7EFE0",
          },
          crimson: "#D62828",
        },
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -10px rgba(15, 58, 38, 0.08), 0 1px 3px rgba(15, 58, 38, 0.04)",
        "soft-lg": "0 20px 50px -14px rgba(15, 58, 38, 0.14), 0 4px 12px rgba(15, 58, 38, 0.05)",
        pill: "0 8px 24px -4px rgba(20, 138, 75, 0.30)",
        "pill-hover": "0 12px 28px -4px rgba(20, 138, 75, 0.42)",
        nav: "0 10px 32px -8px rgba(15, 58, 38, 0.10), 0 1px 4px rgba(15, 58, 38, 0.04)",
      },
    },
  },
  plugins: [typography],
};

export default config;
