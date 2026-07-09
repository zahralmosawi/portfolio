/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./main.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#020202",
        surface: "#222222",
        "surface-high": "#2c292b",
        primary: "#dbbed7",
        "primary-container": "#231123",
        "on-surface": "#e7e1e3",
        "on-surface-variant": "#cfc3ca",
        muted: "#988e94",
        "outline-variant": "#4c454a",
      },
      fontFamily: {
        sans: ["Ubuntu Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        display: ["Ubuntu Sans", "sans-serif"],
        jersey: ["Jersey 25", "sans-serif"],
      },
      maxWidth: { container: "1200px" },
    },
  },
  plugins: [],
};
