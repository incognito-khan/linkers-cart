/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // if using /src structure
  ],
  theme: {
    extend: {
      colors: {
        "custom-purple": "var(--color-custom-purple)",
        "secondary-color": "#30449E",
        "bg-color": "#384DAA",
      },
      //   screens: {
      //     "2K-devive": "1800px",
      //     "4K-devive": "2200px",
      //     "Mobile-lg": "425px",
      //     "Mobile-md": "375px",
      //     "Mobile-sm": "320px",
      //   },
    },
  },
  plugins: [],
};
