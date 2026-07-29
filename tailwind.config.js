/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial Kadja Suerda — ver planejamento de marca
        cream: '#FBF8F4',      // fundo base
        sand: '#F1E9E0',       // superfície secundária / alternância de seção
        gold: '#B8845F',       // cor de marca (destaque, botões, ícones)
        'gold-deep': '#8A5A3B',// cor de marca (profundidade, hover, categorias)
        ink: '#2A211C',        // texto principal / fundo escuro do CTA final
        'ink-soft': '#6E625A', // texto secundário
        line: '#E7DCCF',       // bordas sutis
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-sora)', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.5rem',
      },
      maxWidth: {
        content: '1280px',
      },
    },
  },
  plugins: [],
};
