/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Sora', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f1f8ee', 100: '#ddefd5', 200: '#bde0ae', 300: '#93ca7e', 400: '#6fb257',
          500: '#52963b', 600: '#3f782d', 700: '#335e26', 800: '#2b4b22', 900: '#1f3d1a', 950: '#0f220c',
        },
        plum: { 50: '#f7f3fb', 100: '#ede5f5', 200: '#dccbeb', 300: '#c2a6da', 400: '#a37fc3', 500: '#8760a8', 600: '#6f4b8c', 700: '#5b3d72', 800: '#4b345d', 900: '#3e2c4c' },
        ink: { DEFAULT: '#0e1612', soft: '#46524b', mute: '#6b776f' },
        sand: { 50: '#faf8f3', 100: '#f3efe4' },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15,34,12,.18)',
        lift: '0 24px 60px -20px rgba(15,34,12,.35)',
        glow: '0 0 0 1px rgba(111,178,87,.25), 0 18px 50px -18px rgba(82,150,59,.55)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
}
