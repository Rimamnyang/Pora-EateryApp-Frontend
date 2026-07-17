/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#26190F",
        paper: "#FCF6EC",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#1F3A2E",
          light: "#2C5443",
          dark: "#142720",
        },
        gold: {
          DEFAULT: "#E3A008",
          light: "#F3C244",
          dark: "#B87F06",
        },
        pepper: {
          DEFAULT: "#C1392B",
          light: "#DB5A4B",
          dark: "#98291E",
        },
        muted: "#8A7B68",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Work Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
