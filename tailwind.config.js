export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3E2C23',
          100: '#EBE6E3',
          200: '#D7CEC8',
          300: '#C2B5AD',
          400: '#AE9D93',
          500: '#9A8478',
          600: '#836A5E',
          700: '#6C5143',
          800: '#553E33',
          900: '#3E2C23', // matching DEFAULT
        },
        secondary: {
          DEFAULT: '#EDE6DF',
        },
        accent: {
          DEFAULT: '#C8A27C',
          light: '#DBC3AC',
          dark: '#B58151',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#6B6B6B',
        },
        background: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'elevated': '0 10px 40px -10px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
