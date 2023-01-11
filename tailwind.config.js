/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'rubik': ['Rubik Gemstones', 'cursive']
      },
      colors: {
        'primary': '#3056D3',
      },
    },
  },
  plugins: [],
}