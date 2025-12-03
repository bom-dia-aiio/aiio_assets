/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-2': 'var(--bg-2)',
        panel: 'var(--panel)',
        stroke: 'var(--stroke)',
        primary: 'var(--primary)',
        'primary-2': 'var(--primary-2)',
        accent: 'var(--accent)',
        text: 'var(--text)',
        muted: 'var(--muted)',
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
        'lg-card': '20px',
      },
    },
  },
  plugins: [],
}

