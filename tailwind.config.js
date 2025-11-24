/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#f47221',
          50: '#fff6ed',
          100: '#ffebd7',
          200: '#ffd4ae',
          300: '#ffb77b',
          400: '#ff8d3f',
          500: '#f47221',
          600: '#e65511',
          700: '#bf410e',
          800: '#9a3512',
          900: '#7d2e13',
        },
      },
    },
  },
  plugins: [],
};
