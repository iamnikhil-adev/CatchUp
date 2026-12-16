import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        bg2: v("bg2"),
        surface: v("surface"),
        ink: v("ink"),
        line: "rgb(var(--ink) / 0.12)",
        p1: v("p1"),
        p2: v("p2"),
        odd: v("odd"),
        onp1: v("onp1")
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px -24px rgb(var(--shadow) / 0.45)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at center, rgb(var(--ink) / 0.08) 1px, transparent 1px)"
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        marquee: { to: { transform: "translateX(-50%)" } }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
