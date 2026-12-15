// scene-library.js — Scene 4: Cozy Library.
// The hardest hunt: a firelit reading room packed with books and small
// props. `v` holds the planted-difference ids active in picture B.

import { W, H, verticalGradient, radialGlow, fillRounded, circle, ellipse, softShadow, paperGrain, paintFlower, paintLeafTuft, seededRandom } from './paint.js';

export const LIBRARY_DIFFS = [
  { id: 'picture-swap', x: 180, y: 92, r: 30, label: 'the picture swapped day for night' },
  { id: 'clock-time', x: 322, y: 90, r: 30, label: 'the clock tells a different time' },
  { id: 'plant-flower', x: 560, y: 122, r: 26, label: 'the sill plant lost its flower' },
  { id: 'book-gone', x: 122, y: 184, r: 28, label: 'a book was borrowed' },
  { id: 'globe-pin', x: 452, y: 182, r: 28, label: 'a pin appeared on the globe' },
  { id: 'flame-low', x: 92, y: 362, r: 32, label: 'the fire burned lower' },
  { id: 'cushion-swap', x: 332, y: 344, r: 30, label: 'the cushion changed its pattern' },
  { id: 'lamp-swap', x: 522, y: 300, r: 30, label: 'the lampshade was swapped' },
  { id: 'mug-added', x: 472, y: 362, r: 26, label: 'someone left a mug' },
  { id: 'cat-tail', x: 244, y: 404, r: 30, label: 'the cat curled its tail the other way' },
];

const BOOK_COLORS = ['#a63d40', '#38618c', '#5b8e7d', '#bc6c25', '#6c4ab6', '#9d4e2e', '#2a9d8f', '#7f5539', '#606c38', '#8e6cc8'];

function paintBookRow(g, x0, baseY, x1, seed, gapAt = -1) {
  const rnd = seededRandom(seed);
  let x = x0;
  let slot = 0;
  while (x < x1 - 10) {
    const w = 10 + rnd() * 8;
    const h = 34 + rnd() * 16;
    const lean = rnd() > 0.86;
    if (slot === gapAt) { x += w + 6; slot++; continue; }
    g.save();
    g.translate(x + w / 2, baseY);
    if (lean) g.rotate(0.13);
    fillRounded(g, -w / 2, -h, w, h, 2, BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)]);
    g.fillStyle = 'rgba(255,235,190,0.65)';
    g.fillRect(-w / 2 + 2, -h + 6, w - 4, 2.2);
    g.fillRect(-w / 2 + 2, -10, w - 4, 2.2);
    g.restore();
    x += w + 2.4;
    slot++;
  }
}

function paintShelves(g, v) {
  // tall bookcase across the top-left and centre
  fillRounded(g, 196, 130, 262, 168, 8, '#6e451f');
  fillRounded(g, 204, 138, 246, 152, 5, '#54341a');
  paintBookRow(g, 212, 204, 442, 61);
  g.fillStyle = '#6e451f'; g.fillRect(204, 204, 246, 7);
  paintBookRow(g, 212, 262, 380, 67);
  // stacked books + tiny plant on the lower shelf
  fillRounded(g, 392, 244, 44, 9, 3, '#a63d40');
  fillRounded(g, 396, 234, 38, 9, 3, '#38618c');
  fillRounded(g, 400, 224, 30, 9, 3, '#bc6c25');
  g.fillStyle = '#6e451f'; g.fillRect(204, 262, 246, 7);
  // left narrow shelf with the borrowable book
  fillRounded(g, 24, 140, 150, 92, 8, '#6e451f');
  fillRounded(g, 32, 148, 134, 76, 5, '#54341a');
  paintBookRow(g, 40, 218, 158, 71, v.has('book-gone') ? 5 : -1);
  // rolling ladder
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(430, 296); g.lineTo(472, 150); g.stroke();
  g.beginPath(); g.moveTo(452, 296); g.lineTo(494, 150); g.stroke();
  g.lineWidth = 3.4;
  for (let i = 0; i < 6; i++) {
    const y = 168 + i * 22;
    const x = 470 - i * 6.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y); g.stroke();
  }
}

function paintFireplace(g, v, t) {
  fillRounded(g, 28, 296, 128, 134, 8, '#9d5b4f');
  g.strokeStyle = 'rgba(80,35,25,0.35)'; g.lineWidth = 2;
  for (let y = 314; y < 426; y += 16) { g.beginPath(); g.moveTo(32, y); g.lineTo(152, y); g.stroke(); }
  for (let x = 56; x < 150; x += 24) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 426); g.stroke(); }
  fillRounded(g, 20, 288, 144, 12, 4, '#6e451f');
  // candles + garland on the mantel
  for (const cx of [44, 140]) {
    fillRounded(g, cx - 4, 266, 8, 22, 3, '#fff3d6');
    circle(g, cx, 262, 3.4, '#ffb703');
    circle(g, cx, 262, 8, radialGlow(g, cx, 262, 10, 'rgba(255,200,80,0.55)', 'rgba(255,200,80,0)'));
  }
  g.strokeStyle = '#2e7d32'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(56, 292); g.quadraticCurveTo(92, 304, 128, 292); g.stroke();
  circle(g, 76, 298, 3, '#e63946'); circle(g, 108, 298, 3, '#e63946');
  // firebox
  fillRounded(g, 52, 332, 80, 84, 10, '#2b1d16');
  g.fillStyle = '#5d4037';
  g.save();
  g.translate(92, 404); g.rotate(0.16); g.fillRect(-26, -5, 52, 9);
  g.rotate(-0.3); g.fillRect(-24, -6, 48, 8);
  g.restore();
  const big = !v.has('flame-low');
  const fh = big ? 46 : 24;
  const flick = Math.sin(t * 9) * 2.4;
  g.beginPath();
  g.moveTo(70, 404);
  g.quadraticCurveTo(74, 404 - fh * 0.6, 92 + flick, 404 - fh);
  g.quadraticCurveTo(110, 404 - fh * 0.6, 114, 404);
  g.closePath();
  g.fillStyle = '#f2762e'; g.fill();
  g.beginPath();
  g.moveTo(80, 404);
  g.quadraticCurveTo(84, 404 - fh * 0.45, 92 - flick, 404 - fh * 0.68);
  g.quadraticCurveTo(100, 404 - fh * 0.45, 104, 404);
  g.closePath();
  g.fillStyle = '#ffd23f'; g.fill();
  circle(g, 92, 392, big ? 44 : 28, radialGlow(g, 92, 392, 48, 'rgba(255,170,60,0.35)', 'rgba(255,170,60,0)'));
  // hearth rug edge + log basket
  fillRounded(g, 160, 404, 30, 26, 5, '#a06a35');
  g.strokeStyle = '#6e451f'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(160, 414); g.lineTo(190, 414); g.stroke();
  circle(g, 170, 402, 5, '#7c4a21'); circle(g, 181, 402, 5, '#8a5a2b');
}

function paintArmchair(g, v, t) {
  // rug with border pattern
  ellipse(g, 330, 440, 210, 32, '#7f5539');
  ellipse(g, 330, 440, 186, 26, '#a63d40');
  ellipse(g, 330, 440, 158, 20, '#c97b5a');
  g.fillStyle = 'rgba(255,240,200,0.5)';
  for (let i = 0; i < 12; i++) {
    const x = 196 + i * 24;
    g.save(); g.translate(x, 440); g.rotate(Math.PI / 4); g.fillRect(-3, -3, 6, 6); g.restore();
  }
  // chair
  softShadow(g, 332, 432, 86, 10, 0.22);
  fillRounded(g, 272, 286, 120, 108, 26, '#38618c');
  fillRounded(g, 284, 298, 96, 84, 20, '#46749f');
  fillRounded(g, 258, 340, 34, 72, 15, '#2f5273');
  fillRounded(g, 372, 340, 34, 72, 15, '#2f5273');
  fillRounded(g, 282, 382, 100, 34, 14, '#46749f');
  g.fillStyle = '#54341a';
  g.fillRect(282, 414, 10, 16); g.fillRect(372, 414, 10, 16);
  // cushion with swappable pattern
  fillRounded(g, 308, 326, 48, 38, 10, '#e9c46a');
  if (v.has('cushion-swap')) {
    for (const [dx, dy] of [[-12, -8], [2, -10], [13, -4], [-6, 4], [9, 8], [-14, 8]]) circle(g, 332 + dx, 345 + dy, 3, '#bc6c25');
  } else {
    g.strokeStyle = '#bc6c25'; g.lineWidth = 3.4;
    for (const dy of [-10, 0, 10]) { g.beginPath(); g.moveTo(312, 345 + dy); g.lineTo(352, 345 + dy); g.stroke(); }
  }
  // open book on the chair arm
  g.save();
  g.translate(386, 352); g.rotate(-0.2);
  g.fillStyle = '#fff8ec';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(-16, -4); g.lineTo(-16, 8); g.lineTo(0, 11); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, 0); g.lineTo(16, -4); g.lineTo(16, 8); g.lineTo(0, 11); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(90,70,40,0.5)'; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(-12, 0); g.lineTo(-3, 2); g.moveTo(3, 2); g.lineTo(12, 0); g.stroke();
  g.restore();
  // sleeping cat curled on the rug
  const cx = 244, cy = 404;
  ellipse(g, cx, cy + 6, 34, 13, '#e8a04c');
  ellipse(g, cx - 4, cy, 28, 15, '#f2b05e');
  circle(g, cx - 24, cy - 4, 11, '#f2b05e');
  g.beginPath(); g.moveTo(cx - 32, cy - 12); g.lineTo(cx - 30, cy - 20); g.lineTo(cx - 24, cy - 13); g.closePath();
  g.fillStyle = '#f2b05e'; g.fill();
  g.strokeStyle = '#8a5a1e'; g.lineWidth = 1.8;
  g.beginPath(); g.arc(cx - 27, cy - 4, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.strokeStyle = '#e8a04c'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath();
  if (v.has('cat-tail')) { g.moveTo(cx + 26, cy + 8); g.quadraticCurveTo(cx + 6, cy + 16, cx - 14, cy + 12); }
  else { g.moveTo(cx + 26, cy + 8); g.quadraticCurveTo(cx + 34, cy - 4, cx + 24, cy - 10); }
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)';
  g.font = 'bold 13px "Trebuchet MS", sans-serif';
  g.fillText('z', cx - 40, cy - 18 + Math.sin(t * 1.6) * 1.6);
  g.font = 'bold 10px "Trebuchet MS", sans-serif';
  g.fillText('z', cx - 48, cy - 26 + Math.sin(t * 1.6 + 1) * 1.6);
}

function paintLampAndTable(g, v) {
  // side table with book stack and (maybe) a mug
  softShadow(g, 472, 428, 44, 7, 0.2);
  g.fillStyle = '#6e451f'; g.fillRect(466, 376, 10, 50);
  ellipse(g, 472, 428, 24, 5, '#6e451f');
  ellipse(g, 472, 374, 46, 11, '#8a5a2b');
  ellipse(g, 472, 370, 46, 11, '#a06a35');
  fillRounded(g, 440, 352, 34, 8, 3, '#5b8e7d');
  fillRounded(g, 444, 344, 28, 8, 3, '#a63d40');
  if (v.has('mug-added')) {
    fillRounded(g, 484, 350, 17, 15, 4, '#e63946');
    ellipse(g, 492, 350, 8.5, 2.8, '#7c4a21');
    g.strokeStyle = '#e63946'; g.lineWidth = 2.6;
    g.beginPath(); g.arc(503, 357, 4.6, -Math.PI / 2, Math.PI / 2); g.stroke();
  }
  // floor lamp
  g.fillStyle = '#3a3548'; g.fillRect(519, 322, 5, 104);
  ellipse(g, 522, 428, 20, 5, '#3a3548');
  g.beginPath();
  g.moveTo(500, 322); g.lineTo(508, 282); g.lineTo(536, 282); g.lineTo(544, 322); g.closePath();
  g.fillStyle = v.has('lamp-swap') ? '#6c4ab6' : '#2e7d32'; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(508, 286, 7, 32);
  circle(g, 522, 318, 30, radialGlow(g, 522, 318, 34, 'rgba(255,230,160,0.5)', 'rgba(255,230,160,0)'));
  // globe on a stand
  g.fillStyle = '#6e451f'; g.fillRect(448, 224, 7, 34);
  ellipse(g, 452, 260, 20, 5, '#6e451f');
  circle(g, 452, 192, 30, '#7ec8f7');
  g.fillStyle = '#57b96a';
  g.beginPath(); g.ellipse(440, 182, 12, 8, 0.5, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(464, 204, 10, 7, -0.4, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(458, 178, 7, 5, 0.2, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(30,80,120,0.4)'; g.lineWidth = 1.4;
  g.beginPath(); g.ellipse(452, 192, 30, 11, 0, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 2.6;
  g.beginPath(); g.arc(452, 192, 34, Math.PI * 0.25, Math.PI * 1.15); g.stroke();
  if (v.has('globe-pin')) {
    circle(g, 452, 182, 5, '#e63946');
    circle(g, 450.4, 180.4, 1.6, 'rgba(255,255,255,0.75)');
    g.strokeStyle = '#8a1c2e'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(452, 186); g.lineTo(452, 194); g.stroke();
  }
}

export function paintLibrary(g, v, t) {
  g.fillStyle = verticalGradient(g, 0, H, [[0, '#5e4633'], [0.6, '#6f5340'], [1, '#7d5f47']]);
  g.fillRect(0, 0, W, H);
  // wall panels
  g.strokeStyle = 'rgba(255,230,190,0.10)'; g.lineWidth = 2;
  for (let x = 24; x < W; x += 92) g.strokeRect(x, 18, 76, 118);
  // floor
  g.fillStyle = '#4a3421'; g.fillRect(0, 428, W, 52);
  g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 2;
  for (let x = 30; x < W; x += 58) { g.beginPath(); g.moveTo(x, 428); g.lineTo(x - 10, 480); g.stroke(); }
  // framed picture above the fireplace (day / night swap)
  fillRounded(g, 146, 58, 68, 68, 5, '#8a5a2b');
  fillRounded(g, 152, 64, 56, 56, 3, v.has('picture-swap') ? '#232946' : '#aee3ff');
  if (v.has('picture-swap')) {
    circle(g, 192, 80, 9, '#fdf0c0');
    circle(g, 196, 77, 7.5, '#232946');
    circle(g, 166, 78, 1.8, '#fff'); circle(g, 176, 96, 1.5, '#fff'); circle(g, 198, 104, 1.6, '#fff');
    ellipse(g, 180, 118, 30, 8, '#3a4a6b');
  } else {
    circle(g, 192, 80, 9, '#ffd23f');
    ellipse(g, 168, 84, 13, 5.5, '#fff');
    ellipse(g, 180, 118, 30, 8, '#57b96a');
    paintFlower(g, 170, 110, 4.5, '#ff7bac', '#ffd23f');
  }
  // wall clock
  circle(g, 322, 90, 27, '#fff8ec');
  g.strokeStyle = '#6e451f'; g.lineWidth = 4.4;
  g.beginPath(); g.arc(322, 90, 27, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#6e451f';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(g, 322 + Math.cos(a) * 21, 90 + Math.sin(a) * 21, 1.6, '#6e451f');
  }
  g.strokeStyle = '#2e2a3a'; g.lineCap = 'round';
  const [ha, ma] = v.has('clock-time') ? [7.5, 30] : [4, 0];
  const hAng = ((ha % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const mAng = (ma / 60) * Math.PI * 2 - Math.PI / 2;
  g.lineWidth = 3.4;
  g.beginPath(); g.moveTo(322, 90); g.lineTo(322 + Math.cos(hAng) * 13, 90 + Math.sin(hAng) * 13); g.stroke();
  g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(322, 90); g.lineTo(322 + Math.cos(mAng) * 19, 90 + Math.sin(mAng) * 19); g.stroke();
  circle(g, 322, 90, 2.6, '#e4572e');
  // round window with night sky + sill plant
  circle(g, 560, 92, 42, '#1d2440');
  circle(g, 546, 80, 1.8, '#fff'); circle(g, 574, 74, 1.5, '#fff'); circle(g, 560, 104, 1.6, '#fff');
  circle(g, 578, 96, 8, '#fdf0c0');
  circle(g, 582, 93, 6.5, '#1d2440');
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 6;
  g.beginPath(); g.arc(560, 92, 42, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(560, 50); g.lineTo(560, 134); g.moveTo(518, 92); g.lineTo(602, 92); g.stroke();
  fillRounded(g, 546, 134, 28, 16, 4, '#c96f4a');
  paintLeafTuft(g, 554, 138, 11, '#3d9b4f', '#2e7d32');
  paintLeafTuft(g, 566, 140, 10, '#57b96a', '#2e7d32');
  if (!v.has('plant-flower')) paintFlower(g, 560, 122, 7.5, '#ff7bac', '#ffd23f');
  paintShelves(g, v);
  paintFireplace(g, v, t);
  paintArmchair(g, v, t);
  paintLampAndTable(g, v);
  paperGrain(g, 33, 220, 0.03);
}
