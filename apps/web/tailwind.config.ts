import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#E8F0FC',
          100: '#C5D5F5',
          200: '#9FBBED',
          300: '#7AA1E5',
          400: '#5487DC',
          500: '#2E6DD4',
          600: '#1E5ABF',
          700: '#1A4A9E',
          800: '#163A7D',
          900: '#0A1628',
        },
      },
    },
  },
  plugins: [],
};

export default config;
