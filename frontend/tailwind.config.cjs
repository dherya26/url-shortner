module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1'
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(180deg, rgba(99,102,241,0.06), rgba(99,102,241,0.02))'
      }
    }
  },
  plugins: []
}
