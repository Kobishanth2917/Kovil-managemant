/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        temple: {
          bg: '#FFFDF7',
          surface: '#FFF5E6',
          saffron: '#E8A64A',
          'saffron-deep': '#D18E32',
          gold: '#D8B86A',
          'gold-soft': '#EAD8A6',
          sage: '#A8B58A',
          'sage-soft': '#EEF2E4',
          ink: '#4A3B32',
          muted: '#806F63',
          border: '#EDE0C8',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Noto Serif Tamil"', 'Georgia', 'serif'],
        tamil: ['"Noto Sans Tamil"', '"Noto Serif Tamil"', 'sans-serif'],
        'tamil-serif': ['"Noto Serif Tamil"', '"Noto Sans Tamil"', 'serif'],
      },
      boxShadow: {
        soft: '0 6px 24px -6px rgba(74, 59, 50, 0.06)',
        card: '0 10px 30px -12px rgba(74, 59, 50, 0.08)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
