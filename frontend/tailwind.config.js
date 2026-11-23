/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        salon: {
          gold:  '#D4AF37',
          rose:  '#FF6B9D',
          dark:  '#1a0a2e',
          card:  '#16213e',
          glass: 'rgba(255,255,255,0.05)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'glow':         'glow 2s ease-in-out infinite alternate',
        'spin-slow':    'spin 20s linear infinite',
        'pulse-glow':   'pulseGlow 2s ease-in-out infinite',
        'slide-up':     'slideUp 0.5s ease-out',
        'fade-in':      'fadeIn 0.6s ease-out',
        'card-hover':   'cardHover 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotateX(0deg)' },
          '50%':      { transform: 'translateY(-20px) rotateX(5deg)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #ec489950, 0 0 40px #ec489930' },
          to:   { boxShadow: '0 0 40px #ec4899aa, 0 0 80px #ec489960' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 1,   textShadow: '0 0 20px #ec489980' },
          '50%':      { opacity: 0.8, textShadow: '0 0 40px #ec4899ff, 0 0 60px #ec489960' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient':  'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
        'hero-gradient':   'linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f3460 100%)',
      },
    },
  },
  plugins: [],
}
