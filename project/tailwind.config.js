/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#100F10',
          50: '#F6F2EB',
          100: '#EDE7DC',
          200: '#D9D1C2',
          300: '#B7AE9C',
          400: '#8A8273',
          500: '#5C5648',
          600: '#3D3930',
          700: '#27241F',
          800: '#191715',
          900: '#100F10',
        },
        cream: {
          DEFAULT: '#F4F0E8',
          50: '#FBF9F4',
          100: '#F4F0E8',
          200: '#EAE3D4',
        },
        accent: {
          DEFAULT: '#C8463C',
          50: '#FBEEEC',
          100: '#F5D9D5',
          400: '#D96A5F',
          500: '#C8463C',
          600: '#A8362E',
          700: '#842822',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        wider2: '0.18em',
        widest2: '0.3em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'hero-pan': {
          '0%': { transform: 'scale(1.12) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.18) translate3d(-2%, -3%, 0)' },
        },
        'clip-reveal': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        'rise-line': {
          '0%': { opacity: '0', transform: 'translateY(110%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-card': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-card-slow': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'sheen': {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)' },
          '60%,100%': { transform: 'translateX(220%) skewX(-12deg)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 1.2s ease both',
        'slow-zoom': 'slow-zoom 12s ease-out both',
        'hero-pan': 'hero-pan 18s ease-out both',
        'clip-reveal': 'clip-reveal 1s cubic-bezier(0.77,0,0.18,1) both',
        'rise-line': 'rise-line 1.1s cubic-bezier(0.22,1,0.36,1) both',
        'float-card': 'float-card 6s ease-in-out infinite',
        'float-card-slow': 'float-card-slow 8s ease-in-out infinite',
        'sheen': 'sheen 2.4s ease-in-out 1.2s infinite',
      },
    },
  },
  plugins: [],
};
