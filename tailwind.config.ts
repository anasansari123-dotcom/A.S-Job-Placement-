import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "400px",
      },
      colors: {
        navy: {
          DEFAULT: "#0B1F4D",
          50: "#E8EEF7",
          100: "#C5D4EB",
          200: "#8FA9D4",
          300: "#5A7EBD",
          400: "#2F5699",
          500: "#0B1F4D",
          600: "#091A40",
          700: "#071433",
          800: "#050E26",
          900: "#030819",
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#FBF6E6",
          100: "#F5E9C2",
          200: "#EBD48A",
          300: "#E0BF52",
          400: "#D4AF37",
          500: "#B8941F",
          600: "#8F7218",
          700: "#665111",
          800: "#3D300A",
          900: "#1A1404",
        },
        accent: "#F4C542",
        surface: "#F8FAFC",
        ink: "#1E293B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(11, 31, 77, 0.08)",
        "soft-lg": "0 12px 40px rgba(11, 31, 77, 0.12)",
        gold: "0 8px 28px rgba(212, 175, 55, 0.35)",
        glass: "0 8px 32px rgba(11, 31, 77, 0.1)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #D4AF37 0%, #F4C542 50%, #B8941F 100%)",
        "navy-gradient":
          "linear-gradient(135deg, #0B1F4D 0%, #1A3A7A 50%, #0B1F4D 100%)",
        "hero-overlay":
          "linear-gradient(135deg, rgba(11,31,77,0.92) 0%, rgba(11,31,77,0.75) 50%, rgba(11,31,77,0.88) 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
