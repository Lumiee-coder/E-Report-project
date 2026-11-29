/** @type {import('tailwindcss').Config} */
export default {
  // Semua class ditulis sebagai string literal di index.html dan src/**/*.js (termasuk template string),
  // jadi pemindaian ini cukup untuk menghasilkan seluruh utility yang dipakai.
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: {
        tac: {
          bg: '#0f172a',
          card: '#1e293b',
          line: '#334155',
          accent: '#f59e0b',
        },
      },
    },
  },
  plugins: [],
};
