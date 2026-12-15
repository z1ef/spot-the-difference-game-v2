// paint.js — shared storybook painting helpers for every Twin Tales scene.
// Both panels are painted by the same code from the same parameters; the
// right panel only flips the planted-difference switches, so the pair match
// everywhere else by construction.

export const W = 640;
export const H = 480;

/** Deterministic random source so both panels speckle identically. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function verticalGradient(g, y0, y1, stops) {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  return grad;
}

export function radialGlow(g, x, y, r, inner, outer) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  return grad;
}

export function roundedRect(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

export function fillRounded(g, x, y, w, h, r, fill) {
  roundedRect(g, x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
}

export function circle(g, x, y, r, fill) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function ellipse(g, x, y, rx, ry, fill, rotation = 0) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function ringStroke(g, x, y, r, color, width) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke();
}

export function softShadow(g, x, y, rx, ry, alpha = 0.18) {
  ellipse(g, x, y, rx, ry, `rgba(38, 30, 60, ${alpha})`);
}

/** Paper grain: tiny deterministic speckles that give flat fills texture. */
export function paperGrain(g, seed, count, alpha = 0.05) {
  const rnd = seededRandom(seed);
  g.save();
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 0.6 + rnd() * 1.7;
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(60,45,20,${alpha})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

/** A scalloped cloud made of overlapping puffs with a soft underside shade. */
export function paintCloud(g, x, y, scale, tint = '#ffffff', shade = 'rgba(150,170,220,0.35)') {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  ellipse(g, 0, 6, 46, 15, shade);
  circle(g, -30, 0, 17, tint);
  circle(g, -8, -9, 23, tint);
  circle(g, 16, -7, 20, tint);
  circle(g, 34, 1, 15, tint);
  ellipse(g, 2, 4, 42, 13, tint);
  g.restore();
}

/** Five-petal flower with a contrasting heart; used in gardens and pots. */
export function paintFlower(g, x, y, r, petal, heart) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ellipse(g, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.58, r * 0.42, petal, a);
  }
  circle(g, x, y, r * 0.42, heart);
  circle(g, x - r * 0.12, y - r * 0.12, r * 0.13, 'rgba(255,255,255,0.55)');
}

/** Leafy tuft: three teardrop leaves fanning from one point. */
export function paintLeafTuft(g, x, y, size, color, dark) {
  g.save();
  g.translate(x, y);
  for (const [dx, dy, rot] of [[-0.5, -0.4, -0.7], [0, -0.75, 0], [0.5, -0.4, 0.7]]) {
    g.save();
    g.translate(dx * size, dy * size);
    g.rotate(rot);
    g.beginPath();
    g.moveTo(0, size * 0.6);
    g.quadraticCurveTo(size * 0.5, 0, 0, -size * 0.7);
    g.quadraticCurveTo(-size * 0.5, 0, 0, size * 0.6);
    g.fillStyle = color;
    g.fill();
    g.strokeStyle = dark;
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(0, size * 0.5);
    g.lineTo(0, -size * 0.55);
    g.stroke();
    g.restore();
  }
  g.restore();
}

/** Simple sitting cat silhouette with ears, tail and optional face details. */
export function paintCat(g, x, y, s, body, dark, opts = {}) {
  const { eyes = 'open', bow = null, tailUp = true, stripes = true } = opts;
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  // tail
  g.strokeStyle = body;
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  if (tailUp) { g.moveTo(16, 14); g.quadraticCurveTo(30, 2, 26, -16); }
  else { g.moveTo(16, 14); g.quadraticCurveTo(30, 16, 34, 8); }
  g.stroke();
  // haunch + chest
  ellipse(g, 2, 12, 19, 13, body);
  ellipse(g, -4, 2, 13, 15, body);
  // head
  circle(g, -6, -14, 12.5, body);
  // ears
  for (const ex of [-16, 3]) {
    g.beginPath();
    g.moveTo(ex, -22);
    g.lineTo(ex + 3, -32);
    g.lineTo(ex + 8, -23);
    g.closePath();
    g.fillStyle = body;
    g.fill();
    g.beginPath();
    g.moveTo(ex + 2.5, -23.5);
    g.lineTo(ex + 3.5, -28.5);
    g.lineTo(ex + 6, -24);
    g.closePath();
    g.fillStyle = '#f6a8b8';
    g.fill();
  }
  if (stripes) {
    g.strokeStyle = dark;
    g.lineWidth = 2;
    for (const sx of [-11, -6, -1]) {
      g.beginPath(); g.moveTo(sx, -25); g.lineTo(sx, -20); g.stroke();
    }
    g.beginPath(); g.moveTo(8, 6); g.quadraticCurveTo(14, 9, 15, 14); g.stroke();
  }
  // face
  g.strokeStyle = dark;
  g.fillStyle = dark;
  g.lineWidth = 1.7;
  if (eyes === 'closed') {
    for (const ex of [-11, -1]) {
      g.beginPath(); g.arc(ex, -14, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    }
  } else {
    circle(g, -11, -15, 1.9, dark);
    circle(g, -1, -15, 1.9, dark);
    circle(g, -10.3, -15.8, 0.6, '#fff');
    circle(g, -0.3, -15.8, 0.6, '#fff');
  }
  g.beginPath(); g.moveTo(-7.5, -10.5); g.lineTo(-4.5, -10.5); g.lineTo(-6, -8.6); g.closePath();
  g.fillStyle = '#e56b8c'; g.fill();
  g.strokeStyle = dark;
  g.lineWidth = 1.1;
  for (const side of [-1, 1]) {
    for (const dy of [-1.5, 1.2]) {
      g.beginPath();
      g.moveTo(-6 + side * 5, -10 + dy);
      g.lineTo(-6 + side * 13, -10.5 + dy * 1.6);
      g.stroke();
    }
  }
  if (bow) {
    g.fillStyle = bow;
    for (const side of [-1, 1]) {
      g.beginPath();
      g.moveTo(6, -24);
      g.lineTo(6 + side * 8, -28.5);
      g.lineTo(6 + side * 8, -19.5);
      g.closePath();
      g.fill();
    }
    circle(g, 6, -24, 2.4, bow);
  }
  g.restore();
}

/** Striped awning valance: alternating bands with a scalloped lower edge. */
export function paintAwning(g, x, y, w, h, colorA, colorB) {
  const bands = 8;
  const bw = w / bands;
  for (let i = 0; i < bands; i++) {
    g.fillStyle = i % 2 ? colorB : colorA;
    g.fillRect(x + i * bw, y, bw + 1, h);
    g.beginPath();
    g.arc(x + i * bw + bw / 2, y + h, bw / 2, 0, Math.PI);
    g.fill();
  }
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.fillRect(x, y + h - 4, w, 4);
}
