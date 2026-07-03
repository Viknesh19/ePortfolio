# ePortfolio - Vikneshwaran Murugaian

A modern, single-page developer portfolio built with **React + TypeScript + Vite**, styled with **Tailwind CSS**, and animated with **Framer Motion**. Dark/light theme, scroll-reveal motion, an animated math-curve preloader, and an interactive projects gallery.

> This is v2 - a full re-platform. The original static HTML/CSS/JS site is archived in [`/legacy`](./legacy).

## Highlights

- **Framer Motion** throughout - hero stagger entrance, scroll reveals, animated counters, typewriter roles, project modal, animated nav indicator.
- **Spiral "math-curve" preloader** - an Archimedean-spiral particle loader on first paint.
- **Light / dark theme** - remembers your choice, respects system preference, no flash on load.
- **Single-page sections** - Hero, About, Skills, Experience, Projects, Education, Contact.
- **Responsive + accessible** - keyboard-friendly, reduced-motion aware, semantic markup.
- **Flexible deploy** - one build works on GitHub Pages (subpath), Vercel, Netlify, or a custom domain.

## Tech Stack

- React 18 + TypeScript
- Vite 5 (build tool)
- Tailwind CSS 3 (design system via CSS variables)
- Framer Motion 11 (animation)
- lucide-react (icons)

## Project Structure

```text
.
├─ index.html              # Vite entry + no-flash theme script
├─ public/                 # static assets (img/, favicon/)
├─ src/
│  ├─ main.tsx             # React entry
│  ├─ App.tsx              # composition (preloader + sections)
│  ├─ index.css            # Tailwind + theme tokens + component classes
│  ├─ data/profile.ts      # ALL content (edit this to update the site)
│  ├─ hooks/useTheme.ts    # theme state + persistence
│  ├─ lib/                 # motion presets, asset() base-path helper
│  └─ components/
│     ├─ layout/           # Navbar, Footer, Background, ScrollProgress, ThemeToggle, Preloader
│     ├─ sections/         # Hero, About, Skills, Experience, Projects, Education, Contact
│     └─ ui/               # Reveal, Section, SectionHeading, Counter, TypeCycle, SkillBar
├─ legacy/                 # the previous static site (kept for reference)
└─ .github/workflows/      # GitHub Pages deploy
```

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run typecheck
```

## Editing Content

Almost everything lives in **`src/data/profile.ts`** - profile, roles, stats, skills, experience,
projects, and education. Update that file and the UI follows. Images go in `public/img/`.

## Deployment

### GitHub Pages (configured)
1. Push to `main`.
2. In the repo: **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds with `VITE_BASE=/ePortfolio/` and publishes.
   Site: `https://viknesh19.github.io/ePortfolio/`.

### Vercel / Netlify (later, or with a custom domain)
Import the repo - framework preset **Vite**, build `npm run build`, output `dist`.
Leave `VITE_BASE` unset so the base is `/` (correct for a domain root).

## Notes

- The base path is controlled by the `VITE_BASE` env var (see `vite.config.ts`), so the same
  codebase deploys to a subpath or a root domain without edits.
- The contact form opens the visitor's email client via `mailto:` - no backend required.
- 3D-style visuals use CSS + Framer Motion (no heavy WebGL dependency), keeping the bundle light.

---

Designed & built by Vikneshwaran Murugaian.
