import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        svRed: "#FF1800",
        svYellow: "#FFD500",
        ink: "#111827",
        muted: "#64748b",
        line: "#d8dee8",
        canvas: "#f7f8fb",
        panel: "#ffffff",
        success: "#0f766e",
        info: "#2563eb"
      },
      boxShadow: {
        panel: "0 18px 50px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;