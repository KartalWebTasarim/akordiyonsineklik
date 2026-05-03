import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#83bd81',
          light: '#b8ddb7',
          dark: '#5a9a58',
          50: '#f2faf2',
          100: '#d4edda',
          200: '#b8ddb7',
          300: '#83bd81',
          400: '#5fa45d',
          500: '#4a8f48',
          600: '#3a7238',
        },
        slate: {
          DEFAULT: '#404e5e',
          light: '#6b7b8d',
          dark: '#2d3848',
          50: '#f5f7f9',
          100: '#e8ecf0',
          200: '#c8d0d8',
          300: '#9aaab8',
          400: '#6b7b8d',
          500: '#404e5e',
          600: '#2d3848',
          700: '#1d2632',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      backgroundImage: {
        'mesh-pattern': "radial-gradient(circle, #83bd8122 1px, transparent 1px)",
        'hero-gradient': 'linear-gradient(135deg, #f7faf7 0%, #e8f5e8 50%, #f0f7f0 100%)',
      },
      backgroundSize: {
        'mesh': '28px 28px',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'count-up': 'countUp 2s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(64, 78, 94, 0.08)',
        'card-hover': '0 16px 48px rgba(64, 78, 94, 0.15)',
        'green-glow': '0 8px 32px rgba(131, 189, 129, 0.35)',
        'green-sm': '0 4px 16px rgba(131, 189, 129, 0.25)',
      },
    },
  },
  plugins: [],
}
export default config
