import { createRng } from './rng';

const BLEND_MODES = {
  normal: 'source-over',
  multiply: 'multiply',
  screen: 'screen',
  overlay: 'overlay',
};

// Renders the full artwork onto a 2D canvas context at any square size.
// All coordinates and blur amounts are scaled from a 1000px reference space,
// so the small preview and the 1000x1000 export look identical.
export function renderArtwork(ctx, params, size) {
  const rng = createRng(params.seed);
  const scale = size / 1000;
  // colorOrder is the user-arranged sequence used for all gradients.
  const colors = params.colorOrder.length > 0 ? params.colorOrder : ['#D61818', '#FFB834'];

  ctx.save();
  ctx.clearRect(0, 0, size, size);
  ctx.filter = 'none';
  ctx.globalCompositeOperation = 'source-over';

  if (params.gradientMode === 'linear') {
    drawLinearGradient(ctx, colors, params.gradientDirection, size);
  } else if (params.gradientMode === 'radial') {
    drawRadialGradient(ctx, colors, params, size);
  } else {
    drawBlobOverlay(ctx, colors, params, size, scale, rng);
  }

  if (params.arcsOn) {
    drawArcs(ctx, params, size, scale, rng);
  }

  ctx.filter = 'none';
  ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
}

function addStops(gradient, colors) {
  if (colors.length === 1) {
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[0]);
    return;
  }
  colors.forEach((color, i) => {
    gradient.addColorStop(i / (colors.length - 1), color);
  });
}

function drawLinearGradient(ctx, colors, directionDeg, size) {
  const angle = (directionDeg * Math.PI) / 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.72;
  const gradient = ctx.createLinearGradient(
    cx - Math.cos(angle) * r,
    cy - Math.sin(angle) * r,
    cx + Math.cos(angle) * r,
    cy + Math.sin(angle) * r
  );
  addStops(gradient, colors);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
}

function drawRadialGradient(ctx, colors, params, size) {
  const cx = size * (params.radialCenterX / 100);
  const cy = size * (params.radialCenterY / 100);
  // Spread 0-200 scales the gradient radius; clamp so it never collapses.
  const radius = Math.max(size * 0.05, size * 0.78 * (params.radialSpread / 100));
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  addStops(gradient, colors);
  // Fill beyond the gradient edge with the outermost color.
  ctx.fillStyle = colors[colors.length - 1];
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
}

function drawBlobOverlay(ctx, colors, params, size, scale, rng) {
  // Soft diagonal base so the whole canvas is covered before blobs layer on top.
  const base = ctx.createLinearGradient(0, 0, size, size);
  addStops(base, colors);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  const blurPx = params.blobBlur * 1.6 * scale;
  ctx.globalCompositeOperation = BLEND_MODES[params.blobBlend] || 'source-over';

  for (let i = 0; i < params.blobCount; i++) {
    const color = colors[Math.floor(rng() * colors.length)];
    const x = size * (0.05 + rng() * 0.9);
    const y = size * (0.05 + rng() * 0.9);
    const radius = size * (params.blobSize / 100) * (0.55 + rng() * 0.5);

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, hexToRgba(color, 0.9));
    gradient.addColorStop(0.65, hexToRgba(color, 0.55));
    gradient.addColorStop(1, hexToRgba(color, 0));

    ctx.filter = blurPx > 0.5 ? `blur(${blurPx}px)` : 'none';
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.filter = 'none';
  ctx.globalCompositeOperation = 'source-over';
}

// Arcs: partial bands cut from oversized circles. Each band gets a
// directional feather — one edge stays more defined while the other fades
// out gradually. The feather is built with an asymmetric radial gradient
// (not a global blur, which would soften both edges equally).
function drawArcs(ctx, params, size, scale, rng) {
  const alpha = params.arcOpacity / 100;
  const outward = params.arcFeatherDirection !== 'inward';
  // Light overall blur softens the angular span ends and adds cloudiness;
  // the one-sided fade itself comes from the gradient below.
  const blurPx = (params.arcSoftness / 100) * 25 * scale;

  ctx.filter = blurPx > 0.5 ? `blur(${blurPx}px)` : 'none';

  for (let i = 0; i < params.arcCount; i++) {
    // --- deterministic per-arc parameters (fixed rng consumption order) ---
    const scatterRollX = rng();
    const scatterRollY = rng();
    const orientationRoll = rng();
    const sideRoll = rng();
    const radiusRoll = rng();
    const spanRoll = rng();
    const thicknessRoll = rng();
    const warmthRoll = rng();

    const vertical =
      params.arcDirection === 'vertical' ||
      (params.arcDirection === 'both' && orientationRoll > 0.5);

    // Center scatter: 0 keeps centers near the middle, 100 lets them roam
    // far outside the canvas. The dominant axis (perpendicular to the
    // sweep) gets pushed further out so only a slice of the circle shows.
    let cx = size * (0.5 + (scatterRollX - 0.5) * 2 * (params.arcScatterX / 100) * 1.1);
    let cy = size * (0.5 + (scatterRollY - 0.5) * 2 * (params.arcScatterY / 100) * 1.1);
    const push = size * (0.35 + sideRoll * 0.5) * (sideRoll > 0.5 ? 1 : -1);
    if (vertical) {
      cx += push;
    } else {
      cy += push;
    }

    // Radius: base +/- variation, in the 1000px reference space.
    const radius = Math.max(
      60 * scale,
      (params.arcBaseRadius + (radiusRoll * 2 - 1) * params.arcRadiusVariation) * 2 * scale
    );

    // Span: user value with slight per-arc variation, aimed at the canvas
    // center so the visible part of the circle actually crosses the frame.
    const spanDeg = Math.min(360, Math.max(6, params.arcSpan * (0.85 + spanRoll * 0.3)));
    const span = (spanDeg * Math.PI) / 180;
    const aim = Math.atan2(size / 2 - cy, size / 2 - cx);
    const a1 = aim - span / 2;
    const a2 = aim + span / 2;

    const thickness = params.arcThickness * scale * (0.8 + thicknessRoll * 0.4);
    const color = warmthRoll > 0.5 ? [255, 255, 255] : [255, 250, 242];

    drawFeatheredBand(ctx, {
      cx,
      cy,
      radius,
      a1,
      a2,
      thickness,
      alpha,
      color,
      outward,
      feather: params.arcFeather / 100,
      hardEdge: params.arcHardEdge / 100,
      softness: params.arcSoftness / 100,
      scale,
    });
  }
  ctx.filter = 'none';
}

// Fills an annular sector with an asymmetric radial gradient:
// a short rise at the hard edge, then a long falloff on the feather side.
function drawFeatheredBand(ctx, band) {
  const { cx, cy, radius, a1, a2, thickness, alpha, color, outward } = band;
  const [r, g, b] = color;
  const rgba = (a) => `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a))})`;

  // Peak alpha: stronger hard edge keeps the band more present.
  const peak = alpha * (0.55 + 0.45 * band.hardEdge);
  // Hard-edge transition width: crisper when hardEdge is high.
  const hardWidth = Math.max(
    2 * band.scale,
    thickness * 0.25 * (1 - band.hardEdge) + band.softness * 14 * band.scale
  );
  // Feather length: how far the soft side fades beyond the band.
  const featherLen = thickness * (0.5 + band.feather * 2.5);

  // Radial extents of the painted region.
  const rHard = outward ? radius - thickness / 2 : radius + thickness / 2;
  const rInner = outward ? rHard - hardWidth : radius - thickness / 2 - featherLen;
  const rOuter = outward ? rHard + thickness + featherLen : rHard + hardWidth;
  const r0 = Math.max(1, rInner);
  const r1 = Math.max(r0 + 1, rOuter);

  const gradient = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
  const t = (rr) => Math.max(0, Math.min(1, (rr - r0) / (r1 - r0)));

  if (outward) {
    // hard edge at inner radius, feather fading outward
    gradient.addColorStop(0, rgba(0));
    gradient.addColorStop(t(rHard), rgba(peak));
    gradient.addColorStop(t(rHard + thickness * 0.6), rgba(peak * 0.55));
    gradient.addColorStop(1, rgba(0));
  } else {
    // feather fading inward, hard edge at outer radius
    gradient.addColorStop(0, rgba(0));
    gradient.addColorStop(t(rHard - thickness * 0.6), rgba(peak * 0.55));
    gradient.addColorStop(t(rHard), rgba(peak));
    gradient.addColorStop(1, rgba(0));
  }

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(cx, cy, r1, a1, a2);
  ctx.arc(cx, cy, r0, a2, a1, true);
  ctx.closePath();
  ctx.fill();
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
