import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0B0C0F",
          800: "#12141A",
          700: "#1A1D24",
        },
        line: {
          DEFAULT: "#262A33",
          bright: "#3A3F4B",
        },
        fg: {
          100: "#EDEFF3",
          400: "#A2A8B4",
          600: "#6E7480",
        },
        accent: {
          500: "#6C7BF4",
          300: "#9DA8FF",
        },
        signal: "#3DD68C",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { content: "1120px" },
      letterSpacing: {
        tightest: "-0.035em",
        eyebrow: "0.12em",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0, 0, 1)",
        inout: "cubic-bezier(0.45, 0, 0.15, 1)",
      },
      keyframes: {
        draw: { to: { strokeDashoffset: "0" } },
      },
    },
  },
  plugins: [],
};
export default config;
