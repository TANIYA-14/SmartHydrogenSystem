module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#32E675',
        hydrogen: '#00e6a6',
        hydrogenGreen: '#32E675',
        slateDark: '#0b1020'
      },
      boxShadow: {
        glass: '0 8px 24px rgba(50,230,117,0.25)'
      },
      backgroundImage: {
        hydrogenBanner: "url('https://images.unsplash.com/photo-1542601098-8f61d7e17966?q=80&w=1600&auto=format&fit=crop')"
      }
    }
  },
  plugins: []
}