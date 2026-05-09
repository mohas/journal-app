
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        sage: '#8B9D83',
        lavender: '#B8A8C9',
        cream: '#F5F1E8',
        terracotta: '#D4A59A',
        'mood-very-sad': '#E57373',
        'mood-sad': '#FFB74D',
        'mood-neutral': '#FFF59D',
        'mood-happy': '#81C784',
        'mood-very-happy': '#4DB6AC',
      },
    },
  },
  plugins: [],
}
