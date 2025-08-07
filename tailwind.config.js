/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryFrom: 'hsl(249, 99%, 64%)',
        primaryTo: 'hsl(278, 94%, 30%)',
        error: 'hsl(0, 100%, 66%)',
        gray200: 'hsl(270, 3%, 87%)',
        gray400: 'hsl(212, 12%, 71%)',
        purple950: 'hsl(278, 68%, 11%)',
        white: 'hsl(0, 100%, 100%)',
      },
    },
  },
  plugins: [],
}
