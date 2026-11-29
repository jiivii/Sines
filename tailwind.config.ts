import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        salvia: '#9CAE9F', terracota: '#E3A995', niebla: '#9EAEB5', ocre: '#DCC088',
        amarillo: '#E9C979', azul: '#A9C6D3', verde: '#9DBBA2', naranja: '#EDA58F',
        crema: '#FFF9F2', rosa: '#F8DED5',
        hoja: '#5A665A', lino: '#F8F3ED', bosque: '#3E4A41', tinta: '#2F3A33',
        bg: 'var(--bg)', panel: 'var(--panel)', ink: 'var(--ink)', soft: 'var(--soft)', line: 'var(--line)',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Fraunces', '"Iowan Old Style"', 'Georgia', 'serif'],
        sans: ['"Jost Variable"', 'Jost', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
