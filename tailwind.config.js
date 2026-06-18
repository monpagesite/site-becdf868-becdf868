/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF3D00',
        secondary: '#FFE500',
        accent: '#00FF94',
        background: '#0A0A0A',
        surface: '#1A1A1A',
        text: '#F5F5F5',
        'text-muted': '#999999',
        border: '#2A2A2A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
      },
      boxShadow: {
        neon: '0 0 30px rgba(255, 61, 0, 0.6)',
      },
    },
  },
  plugins: [],
}
