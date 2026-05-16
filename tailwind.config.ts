import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#102322",
        pine: "#173F3A",
        moss: "#1F7A68",
        mint: "#DDF2EC",
        pearl: "#F8F4EE",
        sand: "#E9DFC9",
        gold: "#C99C49",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(16, 35, 34, 0.12)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(221, 242, 236, 0.95), transparent 45%), radial-gradient(circle at 80% 10%, rgba(201, 156, 73, 0.18), transparent 24%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

