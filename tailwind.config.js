/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e3a5f',
        },
        secondary: {
          DEFAULT: '#64748b',
        },
        accent: {
          DEFAULT: '#2563eb',
          hover: '#1d4ed8',
        },
        surface: {
          DEFAULT: '#f1f5f9',
        },
        text: {
          DEFAULT: '#0f172a',
          muted: '#64748b',
        },
        success: {
          DEFAULT: '#10b981',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
