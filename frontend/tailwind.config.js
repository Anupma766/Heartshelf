/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        rose: {
          50:  '#FFF0F5',
          100: '#FFD6E7',
          200: '#FFADD2',
          300: '#FF85BB',
          400: '#F06292',
          500: '#E91E8C',
          600: '#C2185B',
          700: '#AD1457',
          800: '#880E4F',
          900: '#560027',
        },
        cream: {
          50:  '#FFFCF8',
          100: '#FFF8F0',
          200: '#FFF0E6',
        },
        mauve: {
          100: '#F3E0E9',
          200: '#E8C4D8',
          600: '#9C4F6E',
          700: '#7A3050',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card':  '0 2px 8px rgba(194,24,91,0.08)',
        'card-hover': '0 8px 32px rgba(194,24,91,0.16)',
        'modal': '0 20px 60px rgba(0,0,0,0.20)',
      },
      borderRadius: {
        'xl':  '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
};
