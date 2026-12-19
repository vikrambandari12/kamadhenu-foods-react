/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#160800',
          bg: '#250f00',
          bg2: '#341500',
          card: '#421a00',
          cardHover: '#502000',
          border: '#6f3204',
          gold: '#d4820a',
          goldBright: '#f39c12',
          goldLight: '#f9d275',
          cream: '#fef3e2',
          creamDark: '#edd3b1',
          muted: '#b87532',
          whatsapp: '#25d366',
          whatsappDark: '#128c7e',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['Lato', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 130, 10, 0.25)',
        'gold-glow-lg': '0 0 35px rgba(212, 130, 10, 0.45)',
        'card-lift': '0 14px 34px rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        bubbleIn: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        panelIn: {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        sheetSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        typingBounce: {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '40%': { transform: 'translateY(-5px)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 18px rgba(212, 130, 10, 0.4)' },
          '50%': { boxShadow: '0 0 32px rgba(249, 210, 117, 0.7)' },
        },
      },
      animation: {
        'bubble-in': 'bubbleIn 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'panel-in': 'panelIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'sheet-up': 'sheetSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'typing-dot': 'typingBounce 1.2s infinite ease-in-out',
        'shimmer': 'shimmer 2s infinite linear',
        'glow-pulse': 'glowPulse 2.6s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
