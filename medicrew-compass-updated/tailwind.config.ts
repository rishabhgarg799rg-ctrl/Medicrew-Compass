import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F3EC",
        forest: "#153D32",
        sage: "#90A99B",
        eucalyptus: "#D9E4DC",
        clay: "#C98B70",
        charcoal: "#202622"
      },
      fontFamily: {
        serifDisplay: ["Cormorant Garamond", "Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(21, 61, 50, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
