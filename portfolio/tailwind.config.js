/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark:        '#06060E',
        'dark-2':    '#0D0D1A',
        'dark-3':    '#12121F',
        light:       '#EDEDF0',
        muted:       '#7878A0',
        'cyan-acc':  '#00F5C4',
        'violet-acc':'#B14EFF',
      },
      fontFamily: {
        display: ['var(--font-unbounded)', 'sans-serif'],
        body:    ['var(--font-karla)',    'sans-serif'],
      },
      animation: {
        float:      'float 7s ease-in-out infinite',
        'float-rev':'float 10s ease-in-out infinite reverse',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-24px)' },
        },
      },
    },
  },
  plugins: [],
}
