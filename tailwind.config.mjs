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
        themebg: "var(--background)",

        primaryContent: "var(--primary-content)",
        secondaryContent: "var(--secondary-content)",
        foreground: "var(--foreground)",
        primaryText: "var(--primary-text)",
        secondaryText: "var(--secondary-text)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        onPrimary: "var(--on-primary)",
        onSecondary: "var(--on-secondary)",
        background: "var(--background)",
      },
      spacing: {
        headerHight: "var(--header-height)",
      },
      height: {
        mainheight: "calc(100dvh - var(--header-height))",
      },
    },
  },
  plugins: [],
};
