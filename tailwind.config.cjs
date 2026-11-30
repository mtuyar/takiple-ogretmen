/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.html', './src/**/*.js'],
  theme: {
    extend: {
      boxShadow: {
        '2xs': '0 1px 1px rgba(15, 23, 42, 0.05)',
        xs: '0 1px 2px rgba(15, 23, 42, 0.06)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
};
