/** @type {import('tailwindcss').Config} */
export default {
  content: [
    ".src//app/**/*.{js,ts,jsx,tsx}", // App Router
  ],
  theme: {
    extend: {
      colors: {
        "custom-purple": "#28116B",
        "secondary-color": "#30449E",
        "bg-color": "#384DAA",
      },
      screens: {
        "2K-devive": "1800px",
        "4K-devive": "2200px",
        "Mobile-lg": "425px",
        "Mobile-md": "375px",
        "Mobile-sm": "320px",
      },
    },
  },
  plugins: [],
};
