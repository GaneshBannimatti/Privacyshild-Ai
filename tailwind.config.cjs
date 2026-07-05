/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        white: '#ffffff',
        'electric-blue': '#00f0ff',
        'electric-blue-light': '#33e0ff',
        purple: '#9d4edd',
        emerald: '#34d399',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};
