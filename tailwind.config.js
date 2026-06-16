/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#EBF2FB',
          100: '#D3E3F6',
          200: '#A8C7ED',
          300: '#6FA0DD',
          400: '#3E78C9',
          500: '#1A4A8A',
          600: '#153C70',
          700: '#102E57',
          800: '#0A1F3D',
          900: '#061226',
        },
        wine: {
          50: '#FBEEF0',
          100: '#F3D3D9',
          200: '#E2A3AF',
          300: '#C96E80',
          400: '#A33C50',
          500: '#6B1A2A',
          600: '#591522',
          700: '#4E1020',
          800: '#380A17',
          900: '#220610',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
