/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#f8fafc",
        coral: "#fb7185",
        ocean: "#2563eb"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(37, 99, 235, 0.18)"
      }
    }
  },
  plugins: []
};
