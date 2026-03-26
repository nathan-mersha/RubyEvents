/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: {
          DEFAULT: '#C41E3A',
          dark: '#8B0000',
          mid: '#9B1629',
        },
        dark: '#1A1A1A',
        gray: '#555555',
        light: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
