/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF5ED',
        sand: '#EFE5D4',
        beige: '#F2E7D8',
        peach: '#ECC8AA',
        ink: '#231F1D',
        muted: '#5E554F',
        teal: '#1F4E46',
        'ocean-teal': '#173E4C',
        terracotta: '#B85D2B',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
      },
      letterSpacing: {
        editorial: '0.2em',
        wideui: '0.14em',
      },
    },
  },
  plugins: [],
};
