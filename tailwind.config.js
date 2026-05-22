/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: "#c89b6d",
        lightbg: "#f8f1eb",
        softpink: "#f6ede7",
        darktext: "#2e221b",
        cream: "#f8f1e8",
        card: "#fcf8f3",
        gold: "#d18b00",
        goldDark: "#c98b00",
        brown: "#1f1712",
        muted: "#5e5145",
        border: "#eadcc9",
      },
    },
  },
  plugins: [],
}