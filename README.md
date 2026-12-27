# VK//OS — Portfolio of Vikneshwaran Murugaian

An immersive 3D developer portfolio framed as a **holographic operating system**: a terminal-style
boot preloader, one persistent WebGL world that rebuilds itself into a new object for every section
as you scroll, glass panels lit by that world, a Ctrl+K command palette, and a custom cursor. Built
with **React + TypeScript + Vite**, **Three.js / React Three Fiber**, **Framer Motion**, **Lenis**,
and **Tailwind CSS**.

> v3.0 — one world, ten objects, three colours. The original static site is archived in [`/legacy`](./legacy).

## Highlights

- **Persistent 3D world** — a single lazy-loaded R3F canvas behind everything. 16,384 points
  (7,168 on phones) form one object per section: reactor, fingerprint, skill constellation, screens,
  office towers, hourglass, database, code brackets, car, graduation cap, gate. They morph on the GPU as
  you scroll, driven by a zero-re-render `scrollBus`. Resolution steps down by itself on slow devices.
- **One light source** — the glass panels read the position of the light in the scene, so their edges
  catch it as you scroll. The floor mirrors the world above it.
- **Rendered project pictures** — made for this site with a small path tracer (`scripts/art`). Their
  accent light is a separate layer, so it follows the theme. Project pages also show the real app, running
  on sample data.
- **VK//OS concept** — boot-sequence preloader, command palette (Ctrl+K), custom cursor, scroll
  readout, Konami-code overdrive easter egg.
- **Interactive sections** — skill groups that light their node in the constellation, filterable
  projects, animated REST pipeline + SQL terminal, typing code editor with a hand-rolled syntax
  highlighter, 3D phone mockup.
- **Dark native / light theme** — persisted, no flash on load.
- **Responsive** — mobile-first (phone / tablet / desktop); reduced-motion fallbacks throughout;
  cursor and heavy effects disable on touch devices.

## Design rules

- **60 / 30 / 10** — background, panel, accent. Dark: zero black `#050505`, graphite `#1F2329`, lime
  `#B6FF2E`. Light: porcelain, white, signal blue `#0057FF`. All of them are tokens at the top of
  `src/index.css`, and the 3D scene reads the same ones. Everything else is a tint of the neutrals.
- **Accent** — only for the main action, the active state and live data.
- **Four type sizes** — `text-label` 12, `text-body` 16, `text-title` 24, `text-display` 40-72.
- **8-point grid** — the spacing scale in `tailwind.config.ts` only has steps of 8 (and 4 for small gaps).
- **One lead element per section** — one display-size line, with its 3D object beside it (above it on
  phones, see the `tall:` variant).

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
│  ├─ index.css                # theme tokens (HSL channels) + glass, buttons, inputs
│  ├─ data/profile.ts          # ALL personal content (edit this to update the site)
│  ├─ data/showcase.ts         # code samples, endpoints, SQL demo, boot lines
│  ├─ lib/                     # scrollBus (DOM→3D bridge), easing, asset(), boot flag
│  ├─ hooks/useTheme.ts        # theme state + module-level theme and accent toggles
│  └─ components/
│     ├─ three/                # Scene (canvas + camera), objects (reactor, particles…), shapes
│     ├─ layout/               # Preloader, Navbar, CommandPalette, Cursor, ScrollProgress, Footer…
│     ├─ sections/             # Hero, About, Skills, Projects, Company, Experience, Systems,
│     │                        # CodeLab, Mobile, Education, Contact
│     └─ ui/                   # Reveal, TiltCard, CodeBlock, Art, Counter, Magnetic…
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

## Project pictures

Each project has a scene in `scripts/art/scenes.glsl`. Rendering needs Chrome and a GPU, about half a
minute a picture on a laptop:

```bash
npm run art             # all of them -> public/img/art/
npm run art -- cartip   # one of them
```

A new project needs a scene with its id there, or any 1600x1000 `<id>.webp` plus a black
`<id>-light.webp` in `public/img/art/`.

Real screens are optional: `public/img/screens/<id>-<n>.webp` (phones 640x1385, desktop 16:10), described
in order under `screens` in `profile.ts`. Use sample data, never a client's. `npm run check:scene` fails if
a project is missing a picture.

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
THEME=light REDUCED=1 npm run shots     # light theme, prefers-reduced-motion
npm run check:scene                     # the data behind the 3D scene
```

## Keyboard & Secrets

- `Ctrl+K` / `⌘K` — command palette (navigate, links, theme, CV, lime or cyan accent)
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
