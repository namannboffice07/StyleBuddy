/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#A78BFA',
        secondary: '#C4F53B',
        accent: '#FF789A',
        cream: '#FFF9EF',
        ink: '#171717',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Outfit"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        brutal: '6px 6px 0px 0px #171717',
        'brutal-sm': '4px 4px 0px 0px #171717',
        'brutal-lg': '10px 10px 0px 0px #171717',
      },
    },
  },
  plugins: [],
};
