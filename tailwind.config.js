/** @type {import('tailwindcss').Config} */

// Colours are named by role. The values live in src/app/globals.css.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: {
    // Hover styles only apply where a pointer can actually hover.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    // In em, so layouts also step down when the reader enlarges text.
    screens: { sm: '40em', md: '48em', lg: '64em', xl: '80em' },
    extend: {
      colors: {
        paper: token('paper'),
        surface: token('surface'),
        tint: token('tint'),
        line: token('line'),
        ink: token('ink'),
        muted: token('muted'),
        accent: {
          DEFAULT: token('accent'),
          strong: token('accent-strong'),
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
