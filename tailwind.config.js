/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  safelist: [
    'bg-purple-200',
    'bg-purple-900',
    'bg-blue-100',
    'bg-blue-900',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#7000FF',
          light: '#9E47FF',
          dark: '#4A00B3',
          50: '#F5F0FF',
          100: '#E8D9FF',
        },
        dark: {
          bg: '#050505',
          card: '#0c0c0e',
          border: '#1a1a1d',
          text: '#e2e2e2'
        }
      },
      boxShadow: {
        'glow': '0 0 30px rgba(112, 0, 255, 0.25)',
        'card': '0 10px 40px -10px rgba(0, 0, 0, 0.08)',
        'card-dark': '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}

