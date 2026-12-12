/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ivory: "#FFFDF9", charcoal: "#1E1B18", coral: "#FF5E5B", marigold: "#FFB703", lavender: "#F3E8FF" },
      fontFamily: { display: ["Fraunces", "Georgia", "serif"], sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
