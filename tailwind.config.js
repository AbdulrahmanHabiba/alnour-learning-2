/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#fef7ff',
        primary: '#c2207f',
        'primary-container': '#f080c0',
        secondary: '#7c52aa',
        'secondary-container': '#ebe0f7',
        tertiary: '#0096cc',
        'tertiary-container': '#dff5fd',
        surface: '#ffffff',
        'surface-container': '#f8eef8',
        'on-surface': '#2e1a28',
      },
      fontFamily: {
        arabic: ['"Noto Sans Arabic"', 'sans-serif'],
        english: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
