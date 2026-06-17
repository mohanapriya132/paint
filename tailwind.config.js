/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAF7F0',
          dim: '#F1ECE0',
        },
        ink: {
          DEFAULT: '#1C1B1F',
          soft: '#3A3740',
        },
        vermilion: {
          DEFAULT: '#E2502C',
          dark: '#C13E1F',
          light: '#F2774F',
        },
        cobalt: {
          DEFAULT: '#2657D6',
          dark: '#1B3FA0',
        },
        ochre: {
          DEFAULT: '#E8A33D',
          dark: '#C97F1F',
        },
        teal: {
          DEFAULT: '#1F8A82',
          dark: '#146760',
        },
        plum: {
          DEFAULT: '#6B2D5C',
          dark: '#4E2043',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        swatch: '0 30px 60px -15px rgba(28,27,31,0.35)',
        card: '0 10px 30px -10px rgba(28,27,31,0.15)',
        lift: '0 18px 40px -12px rgba(28,27,31,0.22)',
      },
      borderRadius: {
        swatch: '0.875rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tilt, 0deg))' },
          '50%': { transform: 'translateY(-10px) rotate(var(--tilt, 0deg))' },
        },
        drip: {
          '0%': { transform: 'translateY(0) scaleY(1)', opacity: '0.9' },
          '70%': { transform: 'translateY(14px) scaleY(1.15)', opacity: '0.6' },
          '100%': { transform: 'translateY(18px) scaleY(1.2)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        drip: 'drip 3.5s ease-in infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
