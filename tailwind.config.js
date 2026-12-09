/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6fa',
          100: '#e6ebf3',
          200: '#cbd6e8',
          300: '#a3b6d6',
          400: '#7491bd',
          500: '#5272a6',
          600: '#405b8b',
          700: '#354a71',
          800: '#2e3e5e',
          900: '#1b2540',
          950: '#101828',
        },
        brand: {
          50: '#f6f2fd',
          100: '#ece4fb',
          200: '#d9c9f6',
          300: '#bfa1ee',
          400: '#a37be3',
          500: '#8b58d4',
          600: '#7a3fc4',
          700: '#6932ab',
          800: '#582b8c',
          900: '#492770',
          950: '#2d1445',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)',
        raised: '0 4px 12px rgba(16, 24, 40, 0.08), 0 2px 4px rgba(16, 24, 40, 0.04)',
      },
    },
  },
  plugins: [],
};
