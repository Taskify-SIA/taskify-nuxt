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
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#4900c7',
          light: '#6c2bd9',
          dark: '#350091',
          50: '#f5f3ff',
          100: '#ede9fe',
        },
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          text: '#cbd5e1'
        }
      },
      boxShadow: {
        'glow': '0 0 20px rgba(73, 0, 199, 0.15)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}

