/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'prime-bg': '#0F171E',
        'prime-bg2': '#1A242F',
        'prime-surface': '#232F3E',
        'prime-teal': '#00A8E1',
        'prime-teal2': '#00C2FF',
        'prime-gray': '#8197A4',
        'prime-border': '#1E3040',
        'prime-gold': '#F5A623',
      },
      fontFamily: {             
        sans: ['Nunito Sans', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'progress': 'progress 2s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        progress: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #0F171E 50%, transparent 100%)',
        'card-gradient': 'linear-gradient(135deg, #1A242F 0%, #0F171E 100%)',
      },
    },
  },
  plugins: [],
}
