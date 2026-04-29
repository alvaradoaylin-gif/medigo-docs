/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        soft: "#f8fafc",
        medical: "#0ea5e9",
        mint: "#10b981",
        danger: "#ef4444",
        amber: "#f59e0b",
        violet: "#7c3aed",
      },
      boxShadow: {
        premium: "0 24px 70px rgba(15, 23, 42, 0.14)",
        soft: "0 14px 35px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
}
