/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0fa14c",
        secondary: {
          red: "#E50000",
          orange: "#FF8D00",
          green: "#028121",
          blue: "#004cff",
          white: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};
