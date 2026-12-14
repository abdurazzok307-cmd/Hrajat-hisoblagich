/**
 * Barcha ranglar src/index.css dagi CSS o'zgaruvchilaridan olinadi.
 * Ranglarni almashtirish uchun faqat o'sha faylni o'zgartiring.
 */
const withAlpha = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
    },
    extend: {
      colors: {
        bg: withAlpha('--color-bg'),
        surface: withAlpha('--color-surface'),
        fg: withAlpha('--color-fg'),
        muted: withAlpha('--color-muted'),
        line: withAlpha('--color-line'),
        ink: withAlpha('--color-ink'),
        brand: {
          1: withAlpha('--brand-1'),
          2: withAlpha('--brand-2'),
          3: withAlpha('--brand-3'),
        },
        income: { DEFAULT: withAlpha('--color-income'), fg: withAlpha('--income-fg') },
        expense: { DEFAULT: withAlpha('--color-expense'), fg: withAlpha('--expense-fg') },
        warning: { DEFAULT: withAlpha('--color-warning'), fg: withAlpha('--warning-fg') },
        cat: {
          food: withAlpha('--cat-food'),
          transport: withAlpha('--cat-transport'),
          utilities: withAlpha('--cat-utilities'),
          entertainment: withAlpha('--cat-entertainment'),
          other: withAlpha('--cat-other'),
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, rgb(var(--brand-1)), rgb(var(--brand-2)), rgb(var(--brand-3)))',
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.04), 0 8px 24px -12px rgb(var(--shadow) / 0.12)',
        'card-hover': '0 2px 4px rgb(var(--shadow) / 0.06), 0 24px 48px -16px rgb(var(--shadow) / 0.22)',
        glow: '0 12px 32px -8px rgb(var(--brand-2) / 0.55)',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(6vw, -4vh) scale(1.1)' },
          '66%': { transform: 'translate(-4vw, 6vh) scale(0.95)' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '25%, 100%': { transform: 'translateX(320%) skewX(-20deg)' },
        },
      },
      animation: {
        blob: 'blob 24s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        shine: 'shine 6s cubic-bezier(0.4, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};
