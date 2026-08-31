import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        teal: {
          50: '#f0f9f9',
          100: '#d0f3f3',
          200: '#a1ebe7',
          300: '#71dfd8',
          400: '#4dd4cc',
          500: '#2dbaa8',
          600: '#0f766e',
          700: '#0a5a56',
          800: '#084a45',
          900: '#063835',
        },
        cream: '#f7faf9',
        gold: '#f59e0b',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
