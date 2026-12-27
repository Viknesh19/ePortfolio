# PRODUCT.md

## What this is

The personal portfolio of **Vikneshwaran Murugaian** (Viknesh) — IT graduate and full-stack /
mobile developer in Johor Bahru, Malaysia. The site itself is the proof of skill: an immersive,
scroll-driven 3D experience that demonstrates frontend craft, WebGL, motion design, and
engineering breadth (Python, Flutter, C#, APIs, data, OCR, Power Platform).

## Register

`brand` — design IS the product. A visitor (recruiter, client, fellow dev) should leave thinking
"this person can ship polished, ambitious software."

## Concept

**VK//OS — a holographic operating system.** The portfolio is framed as a personal OS the visitor
boots into: a terminal-style boot preloader, one persistent WebGL world whose particles rebuild
themselves into a new object for every section (reactor, fingerprint, constellation, screens,
hourglass, database, code, car, graduation cap, gate), glass panels lit by that world, a Ctrl+K
command palette as the OS command line, and a custom cursor as the OS pointer.
Section titles keep the OS voice ("Deployed missions", "Execution history"). Menus, the palette and
the readout use one set of plain names (Projects, Timeline, Contact), so people find what they look for.

## Audience & scene

A recruiter or client opens the link at their desk, most likely in a dim office or at night,
on a laptop with decent GPU. Dark theme is the native mode (light is the
alternate). They give it 30 seconds — the hero must land instantly, and every scroll must
reward them.

## Visual system

- **Palette, 60 / 30 / 10:** zero black `#050505`, graphite `#1F2329`, one lime accent `#B6FF2E`.
  Light mode: porcelain, white and slate, signal blue `#0057FF`. The accent marks the main action,
  the active state and live data, nothing else. Other greys are tints of the neutrals. Cyan is an
  alternate dark accent (Ctrl+K).
- **Type:** Chakra Petch (display — squared, HUD-native), Sora (body), JetBrains Mono (code,
  readouts). Four sizes: 12, 16, 24 and one fluid display size. The name in the hero is artwork,
  outside the scale.
- **Space:** 8-point grid, generous. One lead element per section.
- **Materials:** glass with a 1px edge that catches the light of the 3D scene, on two planes. A
  polished floor that mirrors the world. Project pictures are neutral graphite renders with one
  accent light.
- **Motion:** Lenis smooth scroll; scroll morphs the 3D world and moves its camera; Framer Motion for
  DOM reveals; one ease-out curve; full `prefers-reduced-motion` fallbacks (content never gated on
  motion).

## Hard constraints

- 60 FPS target: DPR clamped, particle counts adaptive, one persistent canvas, no postprocessing.
- Fully responsive; 3D world simplifies on mobile.
- No backend: contact = mailto compose; CV = static PDF (`public/Vikneshwaran-CV.pdf`).
- Deploys to Vercel / GitHub Pages (HashRouter + BASE_URL-aware asset helper).
- Content source of truth: `src/data/profile.ts` + `src/data/showcase.ts`.
