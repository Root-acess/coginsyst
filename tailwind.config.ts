import { type Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'signal-blue': '#2C6FEB',
        'deep-navy': '#0F2057',
        'ice-tint': '#EBF1FD',
        'system-black': '#0B1220',
        'pulse': '#5A91FF',
        'circuit-green': '#00C6A2',
        'surface': '#F4F6FB',
        'border': '#D1D9EF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;