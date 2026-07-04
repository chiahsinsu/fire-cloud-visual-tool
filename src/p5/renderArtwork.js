import { createRng } from './rng';

// Renders the full artwork onto a 2D canvas context at any square size.
// All coordinates and blur amounts are scaled from a 1000px reference space,
// so the small preview and the 1000x1000 export look identical.
export function renderArtwork(ctx, params, size) {
  const rng = createRng(params.seed);
  const scale = size / 1000;
  const colors = params.activeColors.length > 0 ? params.activeColors : ['#D61818', '#FFB834'];

  ctx.save();
  ctx.clearRect(0, 0, size, size);
  ctx.filter = 'none';

  if (params.gradientMode === 'linear') {
    drawLinearGradient(ctx, colors, params.gradientDirection, size);
  } else if (params.gradientMode === 'radial') {
    drawRadialGradient(ctx, colors, size);
  } else {
    drawBlobOverlay(ctx, colors, params, size, scale, rng);
  }

  if (params.curveOn) {
    drawCurves(ctx, params, size, scale, rng);
  }

  ctx.filter = 'none';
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

function drawRadialGradient(ctx, colors, size) {
  const cx = size / 2;
  const cy = size / 2;
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.78);
  addStops(gradient, colors);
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
}

function drawCurves(ctx, params, size, scale, rng) {
  const alpha = params.curveOpacity / 100;
  const blurPx = params.curveBlur * 1.4 * scale;
  const amplitude = size * 0.45 * (params.curveCurvature / 100);
  const vertical = params.curveDirection === 'vertical';

  ctx.lineCap = 'round';
  ctx.filter = blurPx > 0.5 ? `blur(${blurPx}px)` : 'none';

  for (let i = 0; i < params.curveCount; i++) {
    const base = size * (0.12 + rng() * 0.76);
    const bendDir = rng() > 0.5 ? 1 : -1;
    const drift = size * (rng() - 0.5) * 0.25;
    const thickness = params.curveThickness * scale * (0.75 + rng() * 0.5);

    // Warm translucent light band: slight tone variation per curve.
    const warmth = rng();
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

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
