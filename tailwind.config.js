/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brick: {
          50: "#fff5f2",
          100: "#ffe6df",
          200: "#ffc7b5",
          300: "#ffa489",
          400: "#ff7f5f",
          500: "#f05d3f",
          600: "#d64b33",
          700: "#b33a29",
          800: "#8f2c20",
          900: "#6f2219"
        },
        cocoa: {
          50: "#fbf6f1",
          100: "#f2e7dc",
          200: "#e4d0bd",
          300: "#d1b093",
          400: "#b98b66",
          500: "#9d6a44",
          600: "#845538",
          700: "#6b4330",
          800: "#54352a",
          900: "#3d261f"
        },
        cream: "#fdf7f2"
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Plus Jakarta Sans", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 40px -20px rgba(34, 24, 16, 0.35)",
        card: "0 16px 32px -24px rgba(34, 24, 16, 0.6)"
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(100, 74, 54, 0.12) 1px, transparent 0)",
        hero: "radial-gradient(circle at top, rgba(240, 93, 63, 0.18), transparent 60%), radial-gradient(circle at 20% 20%, rgba(185, 139, 102, 0.2), transparent 55%)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both"
      }
    }
  },
  plugins: [require("@tailwindcss/typography"), require("tailwindcss-animate")]
};
