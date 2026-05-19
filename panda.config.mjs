import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  include: ["./src/**/*.{js,jsx,ts,tsx}", "./pages/**/*.{js,jsx,ts,tsx}"],
  exclude: [],
  theme: {
    extend: {
      tokens: {
        colors: {
          accent: { value: "#aa3bff" },
          "accent-bg": { value: "rgba(170, 59, 255, 0.1)" },
          "accent-border": { value: "rgba(170, 59, 255, 0.5)" },
          "social-bg": { value: "rgba(244, 243, 236, 0.5)" },
        },
        fonts: {
          sans: { value: "system-ui, 'Segoe UI', Roboto, sans-serif" },
          heading: { value: "system-ui, 'Segoe UI', Roboto, sans-serif" },
          mono: { value: "ui-monospace, Consolas, monospace" },
        },
        fontSizes: {
          root: { value: "18px" },
          h1: { value: "56px" },
          "h1-mobile": { value: "36px" },
          h2: { value: "24px" },
          "h2-mobile": { value: "20px" },
          body: { value: "16px" },
          code: { value: "15px" },
        },
        lineHeights: {
          root: { value: "145%" },
          h2: { value: "118%" },
          code: { value: "135%" },
        },
        letterSpacings: {
          root: { value: "0.18px" },
          h1: { value: "-1.68px" },
          h2: { value: "-0.24px" },
        },
        spacing: {
          0: { value: "0" },
          1: { value: "4px" },
          2: { value: "8px" },
          3: { value: "12px" },
          4: { value: "16px" },
          5: { value: "20px" },
          6: { value: "24px" },
          7: { value: "25px" },
          8: { value: "32px" },
          9: { value: "48px" },
          10: { value: "88px" },
        },
        radii: {
          sm: { value: "8px" },
          md: { value: "12px" },
          lg: { value: "16px" },
          xl: { value: "24px" },
        },
        sizes: {
          root: { value: "1126px" },
        },
      },
      semanticTokens: {
        colors: {
          text: { value: { base: "#6b6375", _dark: "#9ca3af" } },
          "text-h": { value: { base: "#08060d", _dark: "#f3f4f6" } },
          bg: { value: { base: "#ffffff", _dark: "#16171d" } },
          border: { value: { base: "#e5e4e7", _dark: "#2e303a" } },
          "code-bg": { value: { base: "#f4f3ec", _dark: "#1f2028" } },
          "accent-bg": { value: { base: "rgba(170, 59, 255, 0.1)", _dark: "rgba(192, 132, 252, 0.15)" } },
          "accent-border": { value: { base: "rgba(170, 59, 255, 0.5)", _dark: "rgba(192, 132, 252, 0.5)" } },
          "social-bg": { value: { base: "rgba(244, 243, 236, 0.5)", _dark: "rgba(47, 48, 58, 0.5)" } },
          accent: { value: { base: "#aa3bff", _dark: "#c084fc" } },
        },
        shadows: {
          default: {
            value: {
              base: "rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px",
              _dark: "rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px",
            },
          },
        },
        fonts: {
          sans: { value: "system-ui, 'Segoe UI', Roboto, sans-serif" },
          heading: { value: "system-ui, 'Segoe UI', Roboto, sans-serif" },
          mono: { value: "ui-monospace, Consolas, monospace" },
        },
        fontSizes: {
          root: { value: "18px" },
          h1: { value: "56px" },
          h2: { value: "24px" },
          body: { value: "16px" },
          code: { value: "15px" },
        },
      },
    },
  },
  outdir: "styled-system",
});
