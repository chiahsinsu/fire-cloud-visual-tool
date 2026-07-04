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

  if (params.curveOn) {
    if (params.curveType === 'arc') {
      drawArcs(ctx, colors, params, size, scale, rng);
    } else {
      drawWaves(ctx, params, size, scale, rng);
    }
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

// Wave: soft flowing translucent bezier bands (v1 curves, kept).
function drawWaves(ctx, params, size, scale, rng) {
  const alpha = params.waveOpacity / 100;
  const blurPx = params.waveBlur * 1.4 * scale;
  const amplitude = size * 0.45 * (params.waveCurvature / 100);

  ctx.lineCap = 'round';
  ctx.filter = blurPx > 0.5 ? `blur(${blurPx}px)` : 'none';

  for (let i = 0; i < params.waveCount; i++) {
    const base = size * (0.12 + rng() * 0.76);
    const bendDir = rng() > 0.5 ? 1 : -1;
    const drift = size * (rng() - 0.5) * 0.25;
    const thickness = params.waveThickness * scale * (0.75 + rng() * 0.5);
    const warmth = rng();
    // "Both" mixes orientations per band, deterministically from the seed.
    const orientationRoll = rng();
    const vertical =
      params.waveDirection === 'vertical' ||
      (params.waveDirection === 'both' && orientationRoll > 0.5);

    const color =
      warmth < 0.5
        ? `rgba(255, 250, 243, ${alpha})`
        : `rgba(255, 238, 219, ${alpha})`;

    const p0 = [-size * 0.2, base];
    const c1 = [size * 0.3, base - amplitude * bendDir + drift];
    const c2 = [size * 0.7, base + amplitude * bendDir * 0.8 + drift];
    const p1 = [size * 1.2, base + drift * 0.5];

    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    if (vertical) {
      ctx.moveTo(p0[1], p0[0]);
      ctx.bezierCurveTo(c1[1], c1[0], c2[1], c2[0], p1[1], p1[0]);
    } else {
      ctx.moveTo(p0[0], p0[1]);
      ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p1[0], p1[1]);
    }
    ctx.stroke();
  }
  ctx.filter = 'none';
}

// Arc: partial rims of very large circles whose centers sit far outside the
// canvas, so only a broad, gently bending band crosses the frame.
function drawArcs(ctx, colors, params, size, scale, rng) {
  const alpha = params.arcOpacity / 100;
  const blurPx = params.arcBlur * 1.4 * scale;
  // arcRadius 1-500 -> 0.5x to 5.5x canvas size. Larger = flatter band.
  const baseRadius = size * (0.5 + params.arcRadius / 100);
  const spread = params.arcPositionSpread / 100;

  ctx.lineCap = 'round';
  ctx.filter = blurPx > 0.5 ? `blur(${blurPx}px)` : 'none';

  for (let i = 0; i < params.arcCount; i++) {
    // The "crossing point" where the rim passes through the canvas.
    const crossing = size * (0.5 + (rng() - 0.5) * 1.4 * spread);
    const along = size * (0.2 + rng() * 0.6);
    const side = rng() > 0.5 ? 1 : -1;
    const radius = baseRadius * (0.85 + rng() * 0.3);
    const thickness = params.arcThickness * scale * (0.8 + rng() * 0.4);
    const colorRoll = rng();
    const orientationRoll = rng();
    const vertical =
      params.arcDirection === 'vertical' ||
      (params.arcDirection === 'both' && orientationRoll > 0.5);

    ctx.strokeStyle = arcColor(params.arcColorMode, colors, colorRoll, alpha);
    ctx.lineWidth = thickness;
    ctx.beginPath();
    if (vertical) {
      // Center far to the left/right; rim crosses the canvas vertically.
      ctx.arc(crossing + side * radius, along, radius, 0, Math.PI * 2);
    } else {
      // Center far above/below; rim crosses the canvas horizontally.
      ctx.arc(along, crossing + side * radius, radius, 0, Math.PI * 2);
    }
    ctx.stroke();
  }
  ctx.filter = 'none';
}

function arcColor(mode, colors, roll, alpha) {
  if (mode === 'white') return `rgba(255, 255, 255, ${alpha})`;
  if (mode === 'brand-tone') {
    // Very pale tint of one of the active colors.
    const hex = colors[Math.floor(roll * colors.length)];
    const [r, g, b] = hexToRgb(hex);
    const mix = (c) => Math.round(c + (255 - c) * 0.8);
    return `rgba(${mix(r)}, ${mix(g)}, ${mix(b)}, ${alpha})`;
  }
  return `rgba(255, 244, 230, ${alpha})`; // warm white
}

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function hexToRgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
