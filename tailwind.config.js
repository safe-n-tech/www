const defaultTheme = require("tailwindcss/defaultTheme")

module.exports = {
  darkMode: 'class',
  content: [
    "./themes/**/layouts/**/*.html",
    "./content/**/layouts/**/*.html",
    "./layouts/**/*.html",
    "./content/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0449B8',
        secondary: '#153E60',
        tertiary: '#89D0FF',
        green: '#1C4A2B',
        orange: '#DC8930',
        red: '#CF4339',
        light_gray: '#F4F6F9',
        gray: '#E2E7EE',
        dark_gray: '#3D4756',
        white: '#FFFFFF',
        light_white: '#F5F7FA',
        black: '#000000',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 38, 64, 0.04), 0 1px 3px rgba(16, 38, 64, 0.06)',
        'card-hover': '0 10px 24px -8px rgba(16, 38, 64, 0.18), 0 2px 6px rgba(16, 38, 64, 0.06)',
      },
      data: {
        selected: 'selected="true"',
        correct: 'correct="true"',
        wrong: 'wrong="true"',
        wrongSelected: 'wrong-selected="true"',
        correctSelected: 'correct-selected="true"',
      },
    },
    fontFamily: {
      sans: ['Marianne', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif'],
      display: ['Marianne', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif']
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '8rem',
        '2xl': '12rem',
      },
    },
  },
  plugins: []
}
