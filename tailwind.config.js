/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tripBlue: "#1D4350",
        brand: {
          DEFAULT: "#1D4350",
          dark: "#16363F",
        },
      },
    },
  },
  plugins: [],
};
