# Fire Cloud Generative Visual Tool

A static image generator for Fire Cloud brand visuals. It produces soft, warm, organic gradient backgrounds — optionally layered with translucent cloud-like curved bands — and exports them as 1000 × 1000 px PNG files, suitable for website backgrounds and product interface visuals.

This is **not** an animation tool: every output is a deterministic static image driven by a seed.

## Features (v2)

- **Three gradient modes** — Linear, Radial, and Blob Overlay (soft overlapping color blobs)
- **8 fixed brand colors** with selectable active swatches (minimum 2 active)
- **Draggable color order** — reorder the active colors to control the gradient sequence: start → end for Linear, center → edge for Radial
- **Radial center & spread** — move the radial center anywhere on the canvas (Center X / Y, 0–100) and control how concentrated or expanded the blend is (Spread, 0–200)
- **Expanded blobs** — up to 100 blobs, plus a **blend mode** control (Normal / Multiply / Screen / Overlay) for richer color interaction; high counts show a performance hint
- **Two overlay types** — **Wave**: soft flowing translucent bands (count, thickness, opacity, blur, curvature); **Arc**: partial rims of very large circles that cross the frame as broad cloud-like light arcs (count, thickness, opacity, blur, radius, position spread, color mode: White / Warm White / Light Brand Tone)
- **Direction: Horizontal / Vertical / Both** for both Wave and Arc — "Both" mixes orientations deterministically per band
- **Seeded randomness** — the same seed always reproduces the same blob, wave, and arc composition
- **Randomize / Reset / Export PNG** — Randomize changes only the seed (colors, order, and settings stay); export is always exactly 1000 × 1000 px, named `fire-cloud-visual-[seed].png`
- Responsive preview canvas (renders smaller for performance; export renders at full resolution)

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
