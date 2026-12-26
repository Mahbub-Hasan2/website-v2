/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter Variable", "sans-serif"],
      },
      colors: { primary: "#1266F1" },
    },
  },
  plugins: [],
};
