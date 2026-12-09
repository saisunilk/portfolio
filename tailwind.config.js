/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d0e10",
        panel: "#141518",
        line: "#24262b",
        text: "#e9e7e2",
        muted: "#9a9ca3",
        accent: "#9db4ff",
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
