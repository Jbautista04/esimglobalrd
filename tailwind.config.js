/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0B5FFF',
          navy: '#082B73',
          green: '#19C37D',
          ink: '#0F172A',
          slate: '#64748B',
          bg: '#F8FAFC',
        },
      },
      boxShadow: {
        soft: '0 14px 40px rgba(11, 95, 255, 0.12)',
        glow: '0 0 0 1px rgba(255,255,255,0.05), 0 12px 50px rgba(11,95,255,0.25)',
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        'pulse-slow': 'pulse 2.4s ease-in-out infinite',
        signal1: 'signal 1.2s ease-in-out infinite 0s',
        signal2: 'signal 1.2s ease-in-out infinite 0.15s',
        signal3: 'signal 1.2s ease-in-out infinite 0.3s',
        signal4: 'signal 1.2s ease-in-out infinite 0.45s',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        signal: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleY(0.7)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
