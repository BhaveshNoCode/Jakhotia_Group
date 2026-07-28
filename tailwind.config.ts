import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          bright: "#8bb543",
          DEFAULT: "#6f972f",
          deep: "#385423",
          ink: "#10251b",
        },
        gold: { DEFAULT: "#b99a5e", soft: "#dcc99d" },
        ink: "#181b17",
        charcoal: { DEFAULT: "#1c2821", 2: "#26342c" },
        cream: "#f5f2e9",
        sand: "#e9e3d4",
        line: "#d9d2c1",
        muted: { DEFAULT: "#696d63", lt: "#b2b6ad" },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        cond: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1240px" },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(20,23,15,.35)",
        lg2: "0 40px 100px -30px rgba(20,23,15,.5)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(.16,1,.3,1)",
      },
      keyframes: {
        loadbar: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(360%)" },
        },
        marquee: { to: { transform: "translateX(-50%)" } },
        pulse2: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".4" } },
      },
      animation: {
        loadbar: "loadbar 1.1s cubic-bezier(.16,1,.3,1) infinite",
        marquee: "marquee 34s linear infinite",
        pulse2: "pulse2 2.2s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
