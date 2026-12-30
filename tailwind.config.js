/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#14532D',
          dark: '#0E3B20',
          mid: '#166534',
          leaf: '#22C55E',
          soft: '#DCFCE7',
          cream: '#F9F7F0',
          creamDark: '#F0ECE0',
          border: '#E5E1D4',
          ink: '#1F2937',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(20, 83, 45, 0.06)',
        card: '0 4px 20px rgba(20, 83, 45, 0.08)',
        elevated: '0 10px 30px rgba(20, 83, 45, 0.12)',
      },
    },
  },
  plugins: [],
};
