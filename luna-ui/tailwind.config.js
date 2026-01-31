/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        luna: {
          navy: "#000080",
          indigo: "#191970",
          silver: "#c0c0c0",
          cyan: "#a7f5ff",
          electric: "#0ef"
        }
      }
    }
  },
  plugins: []
}
