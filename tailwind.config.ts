import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg))',
        'bg-2': 'hsl(var(--bg-2))',
        surface: 'hsl(var(--surface) / <alpha-value>)',
        ink: 'hsl(var(--ink) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        line: 'hsl(var(--line) / <alpha-value>)',
        brand: 'hsl(var(--brand) / <alpha-value>)',
        brand2: 'hsl(var(--brand-2) / <alpha-value>)',
        accent: 'hsl(var(--accent) / <alpha-value>)',
        hot: 'hsl(var(--hot) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'system-ui', 'sans-serif'],
        sans: ['Sora', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        glow: '0 0 24px hsl(var(--brand) / 0.35)',
        'glow-lg': '0 0 60px hsl(var(--brand) / 0.3)',
        panel: 'var(--shadow)',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        scan: {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(100%)' },
        },
        flow: {
          from: { 'stroke-dashoffset': '24' },
          to: { 'stroke-dashoffset': '0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        blink: 'blink 1.1s step-end infinite',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        scan: 'scan 3.2s linear infinite',
        flow: 'flow 0.9s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
