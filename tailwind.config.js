/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: {
          DEFAULT: '#9B0E24',
          dark: '#6B0000',
          mid: '#7D1020',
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
