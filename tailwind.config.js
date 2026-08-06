/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        caribe: {
          50:  '#eff9ff',
          100: '#def1ff',
          200: '#b6e4ff',
          300: '#75d0ff',
          400: '#2cb8ff',
          500: '#009fe6',
          600: '#007fc2',
          700: '#00659e',
          800: '#055583',
          900: '#0a486d',
          950: '#072d48'
        },
        tropical: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d'
        },
        arena: {
          50:  '#fdf9f0',
          100: '#faf0d8',
          200: '#f4dfae',
          300: '#ecc77a',
          400: '#e4ad4d',
          500: '#dc9430',
          600: '#c47826',
          700: '#a35c22',
          800: '#854a22',
          900: '#6e3d1f'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif']
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(0,0,0,0.15)',
        'card': '0 12px 24px -10px rgba(0,0,0,0.18)'
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
