/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./index.js",
    "./src/**/*.js",
    "./templates/**/*.{html,js}"
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-subtle": "var(--color-surface-subtle)",
        border: "var(--color-border)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          contrast: "var(--color-primary-contrast)",
          text: "var(--color-primary-text)"
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          hover: "var(--color-secondary-hover)",
          contrast: "var(--color-secondary-contrast)"
        },
        danger: {
          DEFAULT: "var(--color-danger)",
          hover: "var(--color-danger-hover)",
          contrast: "var(--color-danger-contrast)",
          text: "var(--color-danger-text)"
        },
        success: {
          DEFAULT: "var(--color-success)",
          contrast: "var(--color-success-contrast)",
          text: "var(--color-success-text)"
        },
        warning: {
          DEFAULT: "var(--color-warning)",
          contrast: "var(--color-warning-contrast)",
          text: "var(--color-warning-text)"
        },
        "canvas-light": "var(--color-canvas-light)",
        "canvas-dark": "var(--color-canvas-dark)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)"
      },
      boxShadow: {
        card: "var(--shadow-card)",
        elevated: "var(--shadow-elevated)"
      }
    }
  },
  plugins: []
};
