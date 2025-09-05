/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight-navy': '#101828',
        'slate-blue': '#1D2939',
        'ghost-white': '#F2F4F7',
        'cool-gray': '#98A2B3',
        'vibrant-orchid': '#A64BEE',
        'emerald-green': '#12B76A',
      }
    },
  },
  plugins: [],
}