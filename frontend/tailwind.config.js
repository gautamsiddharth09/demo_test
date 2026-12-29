/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#111b15', forest: '#1b2b20', mint: '#c9f3d0', lime: '#c5f36b', sage: '#e8efe4', paper: '#f6f7f1' },
    fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] }
  }},
  plugins: []
};