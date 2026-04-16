import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-surface": "#2b3531",
        "on-primary-container": "#005d4a",
        "surface-container-high": "#e1eae5",
        "primary-fixed": "#92f5d6",
        "error-container": "#fa746f",
        "on-tertiary-container": "#215b66",
        surface: "#f6faf7",
        "surface-container": "#e8f0eb",
        "secondary-container": "#cee9dd",
        "on-surface-variant": "#57615d",
        "inverse-primary": "#9bfede",
        "tertiary-container": "#b7eefc",
        tertiary: "#2f6673",
        "surface-bright": "#f6faf7",
        outline: "#727d78",
        "surface-container-highest": "#dae5df",
        "on-error": "#fff7f6",
        "surface-container-lowest": "#ffffff",
        "primary-container": "#92f5d6",
        "primary-fixed-dim": "#84e7c8",
        "on-background": "#2b3531",
        "outline-variant": "#aab4af",
        "on-secondary": "#e4fff3",
        "on-tertiary": "#eefbff",
        "surface-container-low": "#eff5f1",
        "secondary-fixed": "#cee9dd",
        "on-secondary-container": "#3f574e",
        "on-primary": "#e4fff3",
        "surface-tint": "#006c56",
        error: "#a83836",
        "surface-dim": "#d2ddd7",
        secondary: "#4c645b",
        background: "#f6faf7",
        primary: "#006c56",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        full: "9999px",
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Be Vietnam Pro", "sans-serif"],
        label: ["Be Vietnam Pro", "sans-serif"],
      },
      boxShadow: {
        ambient: "0 12px 32px rgba(43, 53, 49, 0.06)",
        "ambient-md": "0 12px 32px rgba(43, 53, 49, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
