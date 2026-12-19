export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { paper: '#F2F5F7', ink: '#12232B', teal: { DEFAULT: '#0F4C5C', soft: '#DCE8EC' }, marigold: '#E3A008', line: '#D5DEE3' },
      fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], body: ['"Public Sans"', 'sans-serif'] }
    }
  },
  plugins: []
}
