/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'whatsapp-green': '#128C7E',
        'whatsapp-dark': '#075E54',
        'whatsapp-light': '#DCF8C6',
        'whatsapp-bg': '#ECE5DD',
      },
      fontFamily: {
        'sans': ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

