# Fire Cloud Generative Visual Tool

A static image generator for Fire Cloud brand visuals. It produces soft, warm, organic gradient backgrounds — optionally layered with translucent cloud-like curved bands — and exports them as 1000 × 1000 px PNG files, suitable for website backgrounds and product interface visuals.

This is **not** an animation tool: every output is a deterministic static image driven by a seed.

## Features (v3)

- **Three gradient modes** — Linear, Radial, and Blob Overlay (soft overlapping color blobs)
- **8 fixed brand colors** with selectable active swatches (minimum 2 active)
- **Draggable color order** — reorder the active colors to control the gradient sequence: start → end for Linear, center → edge for Radial
- **Radial center & spread** — move the radial center anywhere on the canvas (Center X / Y, 0–100) and control how concentrated or expanded the blend is (Spread, 0–200)
- **Expanded blobs** — up to 100 blobs, plus a **blend mode** control (Normal / Multiply / Screen / Overlay) for richer color interaction; high counts show a performance hint
- **Art-directed arc bands** — partial bands cut from oversized circles, rendered as translucent white / warm-white cloud-like light layers on top of the gradient. Controls: Count (1–30), Base Radius, **Radius Variation** (each arc gets its own size), **Arc Span** (short partial arcs to long sweeps), Thickness, Opacity, Softness, and **Center Scatter X / Y** (arc centers may sit far outside the canvas, so only a slice of a much larger shape shows)
- **Directional feathering** — each arc has one harder, more defined edge and one gradually fading edge, built with asymmetric radial gradients (not a uniform blur). Tune it with **Feather** (fade length), **Hard Edge Strength**, and **Feather Direction** (Inward / Outward)
- **Direction: Horizontal / Vertical / Both** — "Both" mixes arc orientations deterministically per band
- **Seeded randomness** — the same seed always reproduces the same blob and arc composition
- **Randomize / Reset / Export PNG** — Randomize changes only the seed (colors, order, and settings stay); export is always exactly 1000 × 1000 px, named `fire-cloud-visual-[seed].png`
- Responsive preview canvas (renders smaller for performance; export renders at full resolution)

### Changed in v3

- **Wave mode removed** — the overlay system is now arc-only, focused on large soft geometric light bands
- **Arc Color Mode removed** — arcs always use subtle white / warm-white tones (never brand colors)

## Tech Stack

- [React](https://react.dev/) — UI and parameter state
- [Vite](https://vitejs.dev/) — dev server and build
- [p5.js](https://p5js.org/) — canvas host for the preview rendering
- Plain CSS — no UI framework

No backend required.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview the production build with:

```bash
npm run preview
```

## Deployment

The site is deployed on [Vercel](https://vercel.com), connected to the GitHub repository. To publish an update:

```bash
git add -A
git commit -m "describe your change"
git push
```

Vercel automatically rebuilds and redeploys on every push to `main`.

## Project structure

```
index.html
src/
  main.jsx               entry point
  App.jsx                app state + layout
  index.css              all styling
  constants.js           brand colors, defaults, export size
  components/
    ControlPanel.jsx     sidebar with all controls
    CanvasPreview.jsx    p5.js preview canvas
    SliderInput.jsx      synced slider + number input
    SegmentedControl.jsx segmented option control
    ColorSwatches.jsx    brand color selection
    ColorOrder.jsx       draggable color ordering
  p5/
    renderArtwork.js     all drawing logic (size-independent)
    exportImage.js       1000×1000 PNG export
    rng.js               seeded deterministic random
```

The rendering logic in `renderArtwork.js` draws into any square canvas size from a 1000 px reference space, so the preview and the exported PNG always match.
