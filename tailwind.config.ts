import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

// The design rules live here instead of in people's heads: `theme.spacing`, `fontSize` and `colors`
// REPLACE Tailwind's defaults, so a class that is off the grid, off the type scale or off the palette
// simply does not generate.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    // 60-30-10: bg is the 60, panel the 30, brand the 10. ink / muted / line are tonal steps of the
    // neutrals, not extra colours.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: 'hsl(var(--bg) / <alpha-value>)',
      panel: 'hsl(var(--panel) / <alpha-value>)',
      raised: 'hsl(var(--raised) / <alpha-value>)',
      ink: 'hsl(var(--ink) / <alpha-value>)',
      muted: 'hsl(var(--muted) / <alpha-value>)',
      line: 'hsl(var(--ink) / 0.12)',
      brand: 'hsl(var(--brand) / <alpha-value>)',
      'on-brand': 'hsl(var(--on-brand) / <alpha-value>)',
    },
    // 8pt grid. `1` (4px) is the only half step, for icon gaps and hairline insets.
    spacing: {
      0: '0px',
      px: '1px',
      1: '0.25rem',
      2: '0.5rem',
      4: '1rem',
      6: '1.5rem',
      8: '2rem',
      10: '2.5rem',
      12: '3rem',
      14: '3.5rem',
      16: '4rem',
      20: '5rem',
      24: '6rem',
      32: '8rem',
      40: '10rem',
      48: '12rem',
      64: '16rem',
      80: '20rem',
      96: '24rem',
    },
    // Four sizes. The hero name is the one exception: it is artwork, sized to the screen (Hero.tsx).
    fontSize: {
      label: ['0.75rem', { lineHeight: '1rem' }],
      body: ['1rem', { lineHeight: '1.5rem' }],
      title: ['1.5rem', { lineHeight: '2rem' }],
      display: ['clamp(2.5rem, 1.5rem + 3.6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
    },
    extend: {
      fontFamily: {
        display: ['"Chakra Petch"', 'system-ui', 'sans-serif'],
        sans: ['Sora', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
        prose: '56ch',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      zIndex: {
        canvas: '0',
        content: '10',
        nav: '40',
        overlay: '50',
        palette: '60',
        cursor: '70',
        preloader: '80',
      },
      keyframes: {
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
        rise: { from: { opacity: '0', transform: 'translateY(16px)' } },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        rise: 'rise 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [
    // `tall:` = the 3D object sits above the copy instead of beside it (same test as Scene.tsx)
    plugin(({ addVariant }) => addVariant('tall', '@media (max-aspect-ratio: 1/1)')),
  ],
} satisfies Config
