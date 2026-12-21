/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDF5",
        ink: "#111111",
        "pop-yellow": "#FFE600",
        "pop-lavender": "#C9A7FF",
        "pop-pink": "#FF4FA3",
        "pop-sky": "#57C7FF",
        "pop-lime": "#B8FF4A",
        "pop-coral": "#FF7A45",
        "tint-yellow": "#FFF8CC",
        "tint-lavender": "#F2EBFF",
        "tint-sky": "#E3F5FF",
        "tint-pink": "#FFE8F3",
        "tint-lime": "#F0FFD4"
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Arial Black"', "Impact", "sans-serif"],
        sans: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        "nb-xs": "2px 2px 0 #111111",
        "nb-sm": "3px 3px 0 #111111",
        nb: "5px 5px 0 #111111",
        "nb-lg": "8px 8px 0 #111111",
        "nb-pink": "4px 4px 0 #FF4FA3",
        "nb-sky": "4px 4px 0 #57C7FF",
        "nb-yellow": "5px 5px 0 #FFE600"
      }
    }
  },
  plugins: []
};
