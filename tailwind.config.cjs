/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./index.tsx",
    "./constants.ts",
  ],
  theme: {
    extend: {
      colors: {
        'accent-beige': '#F5F5DC',
      },
    },
  },
  plugins: [
  ],
}
