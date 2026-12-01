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
        'card-lift': '0 12px 30px rgba(0, 0, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
