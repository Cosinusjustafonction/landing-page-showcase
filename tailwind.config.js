/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Design 1 – dark navy + electric blue */
        'navy-900': '#0B1D3A',
        'navy-800': '#112D55',
        'teal-900': '#0D3B4F',
        electric: '#00B4D8',
        /* Design 3 – bold navy + teal */
        navy: '#0F1923',
        'navy-light': '#1A2A3A',
        'navy-dark': '#0A1118',
        teal: '#14B8A6',
      },
      animation: {
        scroll: 'scroll 30s linear infinite',
        marquee: 'marquee 30s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
