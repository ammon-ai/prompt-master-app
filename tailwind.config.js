/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#58CC02',
          'green-dark': '#46A302',
          blue: '#1CB0F6',
          purple: '#CE82FF',
          red: '#FF4B4B',
          orange: '#FF9600',
          yellow: '#FFC800',
        },
        ui: {
          bg: '#FFFFFF',
          'bg-secondary': '#F7F7F7',
          border: '#E5E5E5',
          text: '#3C3C3C',
          'text-secondary': '#777777',
        },
        feedback: {
          correct: '#58CC02',
          'correct-bg': '#D7FFB8',
          incorrect: '#FF4B4B',
          'incorrect-bg': '#FFDFE0',
        },
      },
      animation: {
        'bounce-in': 'bounceIn 0.5s ease-out',
        'shake': 'shake 0.5s ease-in-out',
        'pulse-green': 'pulseGreen 2s infinite',
        'confetti-fall': 'confettiFall 3s ease-in forwards',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(88, 204, 2, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(88, 204, 2, 0)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
