import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'score-high': '#008800',
        'score-medium': '#FFD700',
        'score-low': '#FF6B6B',
      },
    },
  },
  plugins: [],
};

export default config;
