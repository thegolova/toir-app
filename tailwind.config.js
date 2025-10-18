/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: { extend: { borderRadius: { xl:"1rem", "2xl":"1.25rem" } } },
  plugins: [],
};
