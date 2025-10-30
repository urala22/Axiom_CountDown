/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Orbitron', 'Courier New', 'monospace'],
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'green-glow': '0 0 20px rgba(34, 197, 94, 0.5)',
        'green-glow-lg': '0 0 40px rgba(34, 197, 94, 0.6)',
      },
    },
  },
  plugins: [],
}

