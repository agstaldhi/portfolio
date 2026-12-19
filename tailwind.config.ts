import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anybody Variable"', '"Anybody Fallback"', "system-ui", "sans-serif"],
        sans: ['"Hanken Grotesk Variable"', '"Hanken Fallback"', "system-ui", "sans-serif"],
      },
      colors: {
        nila: {
          950: "#0A1236",
          900: "#0C1640",
          700: "#1B2F78",
        },
        kapas: {
          DEFAULT: "#E9E6DA",
          shade: "#CFCBBB",
        },
        secang: {
          DEFAULT: "#B23A48",
          ink: "#9E2B39",
        },
        kunyit: "#E8A317",
        lumut: "#35604A",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "var(--radius)",
        sm: "var(--radius)",
      },
      maxWidth: {
        loom: "1680px",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
