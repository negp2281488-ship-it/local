import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          deep:     '#07060D',
          card:     '#0F0D1C',
          surface:  '#151222',
          elevated: '#1C1830',
        },
        primary:   '#FF4D8D',
        secondary: '#B94FFF',
        gold:      '#F5C842',
        teal:      '#4FD8FF',
        green:     '#3DFF8A',
        text: {
          primary:   '#EDE9F5',
          secondary: '#9B93B8',
          muted:     '#5C5478',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans:  ['Outfit', 'sans-serif'],
      },
      animation: {
        'float':      'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 7s ease-in-out infinite',
        'morph':      'morphBlob 12s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
        'orbit':      'orbit 12s linear infinite',
        'spin-slow':  'spin 20s linear infinite',
        'heartbeat':  'heartbeat 1.4s ease-in-out infinite',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseGlow:  { '0%,100%': { opacity: '0.4', filter: 'blur(60px)' }, '50%': { opacity: '0.75', filter: 'blur(72px)' } },
        morphBlob:  {
          '0%,100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '33%':     { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '66%':     { borderRadius: '50% 40% 60% 30% / 40% 50% 60% 40%' },
        },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        orbit:      { from: { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' }, to: { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' } },
        heartbeat:  { '0%,100%': { transform: 'scale(1)' }, '14%': { transform: 'scale(1.2)' }, '28%': { transform: 'scale(1)' } },
      },
      boxShadow: {
        'glow-pink':   '0 0 40px rgba(255,77,141,0.25), 0 0 80px rgba(255,77,141,0.1)',
        'glow-purple': '0 0 40px rgba(185,79,255,0.25), 0 0 80px rgba(185,79,255,0.1)',
        'glow-gold':   '0 0 30px rgba(245,200,66,0.3)',
        'card':        '0 8px 32px rgba(0,0,0,0.45)',
        'card-hover':  '0 16px 48px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
      },
    },
  },
  plugins: [],
} satisfies Config
