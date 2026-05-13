/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      colors: {
        primary: { DEFAULT: 'var(--pn-primary)', dark: 'var(--pn-primary-dark)', light: 'var(--pn-primary-light)' },
        accent: { DEFAULT: 'var(--pn-accent)', light: 'var(--pn-accent-light)' },
      },
      fontFamily: {
        sans: ['var(--pn-font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};