# AURELIS — *Time, Refined.*

A cinematic, scroll-driven storytelling website for a fictional independent
luxury watchmaker. Not a shop — an interactive product film that moves the
visitor through the brand, its philosophy, four timepieces, the craft behind
them, and a closing reveal.

Built as a portfolio / demo e-commerce experience.

![Chapters](https://img.shields.io/badge/chapters-brand→philosophy→atlas→noir→solaris→orbit→craft→collection→reveal-111)

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v4** (design tokens in `src/index.css` via `@theme`)
- **GSAP** + **ScrollTrigger** — pinning, parallax, scrubbed "camera" moves,
  reveals, chapter transitions
- **Lenis** — smooth scroll, bridged to ScrollTrigger
- **Lucide React** — icons

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## The journey

```
Preloader → Hero (TIME, REFINED.) → Philosophy → Four Expressions
→ ATLAS 01 → NOIR 02 → (interlude) → SOLARIS 03 → (interlude)
→ ORBIT 04 (pinned teardown) → 72 Hours → Craft → Materials (pinned h-scroll)
→ Details gallery → The Collection → Specifications → Final Reveal → Footer
```

Each chapter carries its own **color temperature**, and chapters fade into one
another (steel → dark → warm → technical → black) so the whole page reads as a
continuous camera journey rather than stacked sections.

## Architecture

```
src/
  components/      one component per chapter + reusable primitives
    WatchRender.jsx    ← procedural SVG watch (the "photography")
    WatchChapter.jsx   ← reusable cinematic product chapter
    ProductDrawer.jsx  ← full product experience overlay
    ...
  data/watches.js  ← single source of truth for all four watches
  hooks/useScrollAnimation.js  ← GSAP context + reveal helpers + reduced-motion
  assets/README.md ← how to swap the SVG watches for real photography
```

## Design notes

- **Self-contained visuals.** Every watch is drawn as an SVG with material
  gradients (steel / black titanium / gold / skeleton), so there are no binary
  image dependencies and the collection looks like one campaign. See
  `src/assets/README.md` to drop in real photos behind the same component API.
- **Custom cursor** (fine-pointer only) — a dot + easing ring that grows over
  interactive targets and shows a label over CTAs.
- **Accessibility** — semantic landmarks, heading hierarchy, focus states,
  keyboard-navigable drawer with focus trap + Escape, skip link, and full
  `prefers-reduced-motion` support (parallax/scrub disabled, content preserved).
- **Performance** — GPU-friendly transforms, lazy work scoped to `gsap.context`,
  code targets modern browsers. ScrollTrigger is refreshed after fonts load so
  positions stay accurate.

## Customization

- **Watches / copy / specs:** edit `src/data/watches.js`.
- **Palette / fonts:** edit the `@theme` block in `src/index.css`.
- **Photography:** follow `src/assets/README.md`.

© 2026 AURELIS — a fictional brand. *Crafted for those who notice.*
