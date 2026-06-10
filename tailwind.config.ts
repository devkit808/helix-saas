import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      colors: {
        void:    '#04050d',
        panel:   '#080916',
        rim:     'rgba(255,255,255,0.06)',
        teal:    '#06b6d4',
        'teal-l':'#67e8f9',
        violet:  '#7c3aed',
        'vio-l': '#c4b5fd',
        rose:    '#f43f5e',
        'rose-l':'#fda4af',
        snow:    '#f0f4ff',
        muted:   'rgba(240,244,255,0.38)',
      },
      boxShadow: {
        teal:   '0 0 30px rgba(6,182,212,0.25)',
        violet: '0 0 30px rgba(124,58,237,0.25)',
        rose:   '0 0 30px rgba(244,63,94,0.20)',
        card:   '0 1px 0 rgba(255,255,255,0.04), 0 4px 32px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'grad-brand': 'linear-gradient(135deg, #06b6d4 0%, #7c3aed 50%, #f43f5e 100%)',
        'grad-teal':  'linear-gradient(135deg, #06b6d4, #0e7490)',
        'grad-card':  'linear-gradient(135deg, rgba(6,182,212,0.05) 0%, rgba(124,58,237,0.03) 100%)',
      },
      keyframes: {
        'mesh-drift': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%':     { transform: 'translate(30px,-20px) scale(1.05)' },
          '66%':     { transform: 'translate(-20px,15px) scale(0.97)' },
        },
        'mesh-drift-2': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '40%':     { transform: 'translate(-40px,25px) scale(1.08)' },
          '70%':     { transform: 'translate(20px,-10px) scale(0.95)' },
        },
        'mesh-drift-3': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '25%':     { transform: 'translate(25px,20px) scale(1.03)' },
          '75%':     { transform: 'translate(-30px,-15px) scale(1.06)' },
        },
        'ticker': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'float-up': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(0.95)', opacity: '0.7' },
          '70%':  { transform: 'scale(1.1)',  opacity: '0' },
          '100%': { transform: 'scale(1.1)',  opacity: '0' },
        },
        'reveal-up': {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal-left': {
          from: { opacity: '0', transform: 'translateX(-28px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'reveal-right': {
          from: { opacity: '0', transform: 'translateX(28px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'reveal-scale': {
          from: { opacity: '0', transform: 'scale(0.93)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'counter': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'mesh-drift':   'mesh-drift 18s ease-in-out infinite',
        'mesh-drift-2': 'mesh-drift-2 22s ease-in-out infinite',
        'mesh-drift-3': 'mesh-drift-3 16s ease-in-out infinite',
        'ticker':       'ticker 28s linear infinite',
        'float-up':     'float-up 4s ease-in-out infinite',
        'pulse-ring':   'pulse-ring 2s ease-out infinite',
        'spin-slow':    'spin-slow 8s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
