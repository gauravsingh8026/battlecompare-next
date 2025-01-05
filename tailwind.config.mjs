/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class", // Enables dark mode via a class
  theme: {
    extend: {
      colors: {
        light: {
          bg: "#ffffff",
          text: "#000000",
          primary: "#4CAF50",
          secondary: "#2C3E50",
        },
        dark: {
          bg: "#1A1A1A",
          text: "#ffffff",
          primary: "#76C7C0",
          secondary: "#34495E",
        },
      },
      height: {
        mainheight: "calc(100vh - 72px)",
      }
    },
  },
  plugins: [],
};
