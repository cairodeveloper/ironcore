/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        iron: {
          50:  '#f4f4f4',
          100: '#e0e0e0',
          200: '#c2c2c2',
          300: '#a3a3a3',
          400: '#858585',
          500: '#666666',
          600: '#4a4a4a',
          700: '#333333',
          800: '#1f1f1f',
          900: '#121212',
          950: '#0a0a0a',
        },
        accent: '#c8a96e',
      },
    },
  },
  plugins: [],
}
