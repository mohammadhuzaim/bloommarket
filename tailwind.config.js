/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // Deep leaf green (primary)
          deep: '#1B5E3A',
          dark: '#14482C',
          mid: '#2E7048',
          leaf: '#4E8D57',
          soft: '#E6F0E4',
          // Jasmine white & ivory (backgrounds)
          cream: '#FCF8F0',
          creamDark: '#F2E8D5',
          ivory: '#FFFDF8',
          // Woven border & earthy browns
          border: '#DECBA7',
          wood: '#6B4C32',
          woodDark: '#4B3421',
          ink: '#2A2018',
          muted: '#6E5D4B',
          // Marigold, turmeric, saffron & brass
          marigold: '#E09F1F',
          marigoldSoft: '#FDF2D4',
          gold: '#C48A25',
          goldLight: '#ECCB7C',
          goldDark: '#8E5E12',
          saffron: '#B85A26',
          kumkum: '#9E3E26',
          // Soft floral pink
          lotus: '#C46B7D',
          lotusSoft: '#F8E9ED',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 14px rgba(91, 64, 40, 0.07)',
        card: '0 6px 24px rgba(91, 64, 40, 0.10)',
        elevated: '0 14px 36px rgba(75, 52, 33, 0.14)',
      },
    },
  },
  plugins: [],
};
