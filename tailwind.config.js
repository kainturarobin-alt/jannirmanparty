/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jnp-blue': {
          DEFAULT: '#0033A0',
          dark: '#002270',
          light: '#1A4DB8',
          soft: '#EBF1FC'
        },
        'jnp-saffron': {
          DEFAULT: '#FF671F',
          dark: '#E0530A',
          light: '#FF8447',
          soft: '#FFF2EB'
        },
        'jnp-green': {
          DEFAULT: '#046A38',
          dark: '#024D28',
          light: '#1B8652',
          soft: '#EAF5EF'
        },
        'jnp-bg': '#F8F9FA'
      },
      fontFamily: {
        devanagari: ['"Noto Sans Devanagari"', 'Poppins', 'sans-serif'],
        sans: ['Poppins', '"Noto Sans Devanagari"', 'sans-serif']
      },
      boxShadow: {
        'tricolor': '0 4px 20px -2px rgba(0, 51, 160, 0.1), 0 2px 10px -2px rgba(255, 103, 31, 0.1)',
        'card': '0 4px 15px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
}
