# VK//OS — Portfolio of Vikneshwaran Murugaian

An immersive 3D developer portfolio framed as a **holographic operating system**: a terminal-style
boot preloader, one persistent WebGL world (reactor core, starfield, neon grid) that the camera
travels through as you scroll, HUD glass panels for content, a Ctrl+K command palette, and a
custom cursor. Built with **React + TypeScript + Vite**, **Three.js / React Three Fiber**,
**Framer Motion**, **Lenis**, and **Tailwind CSS**.

> v2.5 — full immersive redesign. The original static site is archived in [`/legacy`](./legacy).

## Highlights

- **Persistent 3D world** — a single lazy-loaded R3F canvas behind everything; scroll progress
  (via a zero-re-render `scrollBus`) drives camera orbit, palette shifts per section, fog, and a
  portal effect at the contact section. Particle counts adapt to device size.
- **VK//OS concept** — boot-sequence preloader, "MODULE nn // CODE" section grammar, command
  palette (Ctrl+K), custom crosshair cursor, scroll HUD readout, Konami-code overdrive easter egg.
- **Interactive sections** — skills constellation (orbital node graph), filterable holographic
  project cards with 3D tilt, alternating runtime-log timeline, animated REST pipeline + SQL
  terminal, typing code editor with a hand-rolled syntax highlighter, 3D phone mockup.
- **Dark native / light "blueprint" theme** — persisted, no flash on load.
- **Responsive** — mobile-first (phone / tablet / desktop); reduced-motion fallbacks throughout;
  cursor and heavy effects disable on touch devices.

## Tech Stack

React 18 · TypeScript · Vite · Tailwind CSS 3 · Three.js + @react-three/fiber ·
Framer Motion 11 · Lenis · lucide-react

## Project Structure

```text
.
├─ index.html                  # entry, fonts (Chakra Petch/Sora/JetBrains Mono), SEO, theme script
├─ public/                     # img/, favicon/, Vikneshwaran-CV.pdf
├─ src/
│  ├─ App.tsx                  # composition: scene, layers, routes, easter egg
│  ├─ index.css                # theme tokens (HSL channels) + HUD material classes
│  ├─ data/profile.ts          # ALL personal content (edit this to update the site)
│  ├─ data/showcase.ts         # code samples, endpoints, SQL demo, boot lines
│  ├─ lib/                     # scrollBus (DOM→3D bridge), motion presets, asset(), boot flag
│  ├─ hooks/useTheme.ts        # theme state + module-level toggle
│  └─ components/
│     ├─ three/                # Scene (canvas + camera rig), objects (starfield, grid, core…)
│     ├─ layout/               # Preloader, Navbar, CommandPalette, Cursor, ScrollProgress, Footer…
│     ├─ sections/             # Hero, About, Skills, Projects, Experience, Systems, CodeLab,
│     │                        # Mobile, Education, Contact, Marquee
│     └─ ui/                   # Reveal, TiltCard, CodeBlock, TypeCycle, Counter, Magnetic…
├─ legacy/                     # previous static site
└─ .github/workflows/          # GitHub Pages deploy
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

Everything personal lives in **`src/data/profile.ts`** (profile, roles, stats, skills,
experience, projects, education) and **`src/data/showcase.ts`** (code samples, API endpoints,
SQL demo). Update those files and the UI follows. Images go in `public/img/` as WebP sized for
their slot (`npm run img:webp` re-encodes new PNG/JPG files with the installed Chrome).

## Resume PDFs

The downloadable CVs are generated, not hand-made. Edit `scripts/cv/data.mjs` (one base plus
`dev` / `it` / `data` overlays) and run:

```bash
npm run cv              # all three -> public/cv/, dev copy -> public/Vikneshwaran-CV.pdf
npm run cv -- data      # one variant
PHOTO=1 npm run cv      # include the portrait
```

The build fails if a variant spills past its page budget (one page; IT may use two).

## Visual check

```bash
npm run build && npm run shots          # phone / tablet / desktop screenshots of every section -> shots/
THEME=light REDUCED=1 npm run shots     # blueprint theme, prefers-reduced-motion
```

## Keyboard & Secrets

- `Ctrl+K` / `⌘K` — command palette (navigate, links, theme, CV)
- `↑↑↓↓←→←→BA` — overdrive mode

## Deployment

### GitHub Pages (configured)
Push to `main`; the workflow builds with `VITE_BASE=/ePortfolio/` and publishes to
`https://viknesh19.github.io/ePortfolio/`.

### Vercel / Netlify
Import the repo — framework preset **Vite**, build `npm run build`, output `dist`.
Leave `VITE_BASE` unset so the base is `/`.

## Notes

- The Three.js chunk is code-split and lazy-loaded (`SceneLazy`), so first paint stays fast.
- The contact form opens the visitor's email client via `mailto:` — no backend required.
- `prefers-reduced-motion` switches the scene to a static frame and disables all loops.

---

Designed & built by Vikneshwaran Murugaian.
