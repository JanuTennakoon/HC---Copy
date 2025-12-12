/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        logo: ['Pacifico', 'cursive'], 
      },
      colors: {
        custom: {
          dark: '#242424',
          pink: '#d946ef',
          purple: '#880CBE',
          light: '#fdf4ff',

        }
      },
    },
  },
  plugins: [],
}