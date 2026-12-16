/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'ted-red': '#E62B1E',
        'ted-red-dark': '#B91C12',
        obsidian: '#0A0A0A',
        charcoal: '#141414',
        paper: '#F5F3EE',
        'paper-muted': '#EAE6DF',
      },
    },
  },
  plugins: [],
};

