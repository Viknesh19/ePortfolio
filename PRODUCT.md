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
boots into: a terminal-style boot preloader, one persistent WebGL world (reactor core, starfield,
grid floor) that the camera travels through as you scroll, HUD-framed glass panels for content,
a Ctrl+K command palette as the OS command line, and a custom cursor as the OS pointer.
Sections read as OS modules: IDENTITY (about), SKILL MATRIX, MISSION ARCHIVE (projects),
RUNTIME LOG (experience), DATA & API OPS, CODE LAB, MOBILE DECK, TRAINING RECORDS (education),
COMM PORTAL (contact).

## Audience & scene

A recruiter or client opens the link at their desk, most likely in a dim office or at night,
on a laptop with decent GPU. Dark theme is the native mode ("blueprint" light mode is the
alternate). They give it 30 seconds — the hero must land instantly, and every scroll must
reward them.

## Visual system

- **Palette (Drenched dark):** matte black `#050505` base; neon cyan (primary), electric blue,
  violet accents; near-white ink. Light mode = "blueprint": cool paper, deep teal/blue inks.
- **Type:** Chakra Petch (display — squared, HUD-native), Sora (body), JetBrains Mono (code,
  HUD labels). Mono is legitimate here: the brand is literally a developer terminal.
- **Materials:** glass panels with 1px cyan-tinted borders, corner brackets (HUD frames),
  scanlines, additive glow, noise grain, vignette.
- **Motion:** Lenis smooth scroll; scroll drives the 3D camera; Framer Motion for DOM reveals;
  ease-out-expo curves; full `prefers-reduced-motion` fallbacks (content never gated on motion).

## Hard constraints

- 60 FPS target: DPR clamped, particle counts adaptive, one persistent canvas, no postprocessing.
- Fully responsive; 3D world simplifies on mobile.
- No backend: contact = mailto compose; CV = static PDF (`public/Vikneshwaran-CV.pdf`).
- Deploys to Vercel / GitHub Pages (HashRouter + BASE_URL-aware asset helper).
- Content source of truth: `src/data/profile.ts` + `src/data/showcase.ts`.
