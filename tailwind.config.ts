import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light premium palette
        bg: {
          cream:    '#FDF9F3',  // Main background
          surface:  '#FFFFFF',  // Cards
          elevated: '#F5F1EA',  // Elevated elements
          muted:    '#EDE8E0',  // Muted backgrounds
        },
        // Accents
        primary:      '#D4956A',  // Rose-gold CTA
        'primary-soft': '#EACDB8', // Soft accent
        secondary:    '#9B7B6B',  // Brown
        gold:         '#C9A86C',  // Gold
        // Text
        text: {
          primary:   '#2D2A26',  // Main text
          secondary: '#6B6560',  // Secondary text
          muted:     '#A39E98',  // Muted text
        },
        // Status
        online:       '#7CB872',  // Online green
        premium:      '#D4956A',  // VIP
        // Legacy support (for gradual migration)
        pink:         '#E8A5B3',
        purple:       '#C4A4B8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans:  ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      animation: {
        'float':      'float 8s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
        'spin-slow':  'spin 20s linear infinite',
        'fade-in':    'fadeIn 0.5s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseSoft:  { '0%,100%': { opacity: '0.6' }, '50%': { opacity: '1' } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        fadeIn:     { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:    { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      boxShadow: {
        'soft':       '0 2px 16px rgba(45, 42, 38, 0.08)',
        'soft-md':    '0 4px 24px rgba(45, 42, 38, 0.1)',
        'soft-lg':    '0 8px 32px rgba(45, 42, 38, 0.12)',
        'card':       '0 2px 16px rgba(45, 42, 38, 0.08)',
        'card-hover': '0 8px 32px rgba(45, 42, 38, 0.14)',
        'glow-gold':  '0 0 20px rgba(212, 149, 106, 0.3)',
        'inner-soft': 'inset 0 2px 4px rgba(0, 0, 0, 0.04)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(212,149,106,0.1), transparent)',
        'gradient-warm': 'linear-gradient(135deg, #FDF9F3, #F5F1EA)',
      },
    },
  },
  plugins: [],
} satisfies Config
