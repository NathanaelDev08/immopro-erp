/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1e3a5f',
        'primary-dark': '#0f2740',
        'secondary': '#c59b27',
        'accent': '#2dd4bf',
        'sell': '#16a34a',
        'rent': '#3b82f6',
        'alert': '#ef4444',
        'warning': '#f59e0b',
      },
    },
  },
  plugins: [],
}
