/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          dark: '#1a5c1a',
          medium: '#2d7a2d',
          light: '#e8f5e8',
          accent: '#3a8a3a',
        },
        cream: '#f0efe8',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
      },
    },
  },
  plugins: [],
};
