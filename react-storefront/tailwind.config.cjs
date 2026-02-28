/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b1220',
        surf: '#0f172a',
        elev: '#111827',
        text: '#e5e7eb',
        muted: '#94a3b8',
        pri: '#0ea5e9',
        acc: '#22c55e',
        bd: '#1f2a44'
      },
      borderRadius: { 'r': '12px' },
      boxShadow: {
        card: '0 16px 30px rgba(0,0,0,.35)'
      }
    }
  },
  plugins: []
}
