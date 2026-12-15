// scene-cafe.js — Scene 2: Cat Café Window.
// A cosy café interior: three cats, a cake counter, string lights and a
// chalk menu. `v` holds the planted-difference ids active in picture B.

import { W, H, verticalGradient, radialGlow, fillRounded, circle, ellipse, softShadow, paperGrain, paintFlower, paintLeafTuft, paintCat, paintAwning, seededRandom } from './paint.js';

export const CAFE_DIFFS = [
  { id: 'bulb-out', x: 160, y: 54, r: 26, label: 'a string-light bulb went out' },
  { id: 'sign-star', x: 148, y: 142, r: 24, label: 'the chalk star was rubbed out' },
  { id: 'plant-flower', x: 596, y: 146, r: 26, label: 'a hanging flower fell' },
  { id: 'bow-swap', x: 327, y: 240, r: 28, label: 'the window cat changed her bow' },
  { id: 'cat-eyes', x: 534, y: 254, r: 26, label: 'the counter cat blinked shut' },
  { id: 'cherry-gone', x: 522, y: 276, r: 28, label: 'a cherry was nibbled' },
  { id: 'book-swap', x: 72, y: 344, r: 28, label: 'a book changed its jacket' },
  { id: 'teapot-pattern', x: 350, y: 382, r: 30, label: 'the teapot swapped its spots' },
  { id: 'cup-gone', x: 298, y: 394, r: 26, label: 'a teacup was cleared away' },
];

function paintWindowView(g) {
  // street view through the café window
  g.save();
  g.beginPath(); g.rect(212, 72, 216, 216); g.clip();
  g.fillStyle = verticalGradient(g, 72, 288, [[0, '#8fd0f7'], [0.6, '#cdeffb'], [1, '#ffeecf']]);
  g.fillRect(212, 72, 216, 216);
  circle(g, 392, 104, 17, '#ffd23f');
  circle(g, 392, 104, 24, 'rgba(255,210,63,0.3)');
  // rooftops across the street
  const houses = [[212, 196, 58, '#f4a261'], [268, 178, 52, '#e76f51'], [318, 204, 62, '#f2cc8f'], [378, 184, 50, '#81b29a']];
  for (const [x, y, w, c] of houses) {
    g.fillStyle = c; g.fillRect(x, y, w, 288 - y);
    g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + w / 2, y - 20); g.lineTo(x + w + 4, y); g.closePath();
    g.fillStyle = '#9d4e2e'; g.fill();
    g.fillStyle = 'rgba(255,255,255,0.85)';
    for (let wy = y + 12; wy < 280; wy += 22) for (let wx = x + 8; wx < x + w - 8; wx += 18) g.fillRect(wx, wy, 9, 12);
  }
  // street tree
  g.fillStyle = '#7c4a21'; g.fillRect(244, 238, 7, 50);
  circle(g, 248, 222, 24, '#3d9b4f');
  circle(g, 232, 234, 16, '#57b96a');
  circle(g, 264, 234, 16, '#57b96a');
  g.restore();
  // frame + mullions + glass shine
  g.strokeStyle = '#7c4a21'; g.lineWidth = 10;
  g.strokeRect(212, 72, 216, 216);
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(320, 72); g.lineTo(320, 288); g.moveTo(212, 180); g.lineTo(428, 180); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.beginPath(); g.moveTo(240, 288); g.lineTo(300, 72); g.lineTo(330, 72); g.lineTo(270, 288); g.closePath(); g.fill();
  paintAwning(g, 196, 44, 248, 26, '#e4572e', '#fff3d6');
  // sill
  fillRounded(g, 198, 288, 244, 14, 5, '#a06a35');
  fillRounded(g, 198, 288, 244, 5, 3, '#c98d4e');
}

function paintStringLights(g, v, t) {
  g.strokeStyle = 'rgba(70,50,30,0.7)'; g.lineWidth = 2;
  g.beginPath();
  g.moveTo(6, 26);
  g.quadraticCurveTo(160, 62, 320, 34);
  g.quadraticCurveTo(480, 62, 634, 26);
  g.stroke();
  const bulbs = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    // sample the two quadratic spans roughly
    const x = 6 + u * 628;
    const y = 30 + Math.sin(u * Math.PI * 2) * 8 + (u > 0.02 && u < 0.98 ? 10 : 0);
    bulbs.push([x, y + 12]);
  }
  bulbs[2] = [160, 54];
  const colors = ['#ffd23f', '#ff7bac', '#7bd88f', '#6ec6ff', '#ffb703'];
  bulbs.forEach(([x, y], i) => {
    g.strokeStyle = 'rgba(70,50,30,0.7)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x, y - 4); g.stroke();
    const out = v.has('bulb-out') && i === 2;
    if (!out) circle(g, x, y, 11, radialGlow(g, x, y, 13, 'rgba(255,240,180,0.55)', 'rgba(255,240,180,0)'));
    circle(g, x, y, 5.6, out ? '#8d8577' : colors[i % colors.length]);
    if (!out) circle(g, x - 1.8, y - 1.8, 1.7, 'rgba(255,255,255,0.8)');
  });
}

function paintMenuBoard(g, v) {
  fillRounded(g, 26, 118, 150, 140, 8, '#3c4a42');
  g.strokeStyle = '#7c4a21'; g.lineWidth = 6; g.strokeRect(26, 118, 150, 140);
  g.fillStyle = '#fff8ec';
  g.font = 'bold 19px "Trebuchet MS", sans-serif';
  g.textAlign = 'center';
  g.fillText('MENU', 96, 148);
  g.font = '13px "Trebuchet MS", sans-serif';
  g.fillStyle = 'rgba(255,248,236,0.9)';
  const lines = ['catpuccino · 4', 'purr-latte · 5', 'mew-ffin · 3', 'tuna toast · 6'];
  lines.forEach((s, i) => g.fillText(s, 96, 174 + i * 19));
  if (!v.has('sign-star')) {
    g.fillStyle = '#ffd23f';
    g.beginPath();
    const cx = 148, cy = 142;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 4.4 : 9.5;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.fill();
  }
  // chalk cup doodle
  g.strokeStyle = 'rgba(255,248,236,0.8)'; g.lineWidth = 2;
  g.strokeRect(44, 136, 18, 12);
  g.beginPath(); g.arc(65, 142, 4, -Math.PI / 2, Math.PI / 2); g.stroke();
}

function paintBookshelf(g, v) {
  fillRounded(g, 24, 300, 156, 150, 8, '#8a5a2b');
  fillRounded(g, 32, 308, 140, 134, 5, '#6e451f');
  const bookColors = ['#e4572e', '#1b998b', '#6c4ab6', '#f2a541', '#d64560', '#2a9d8f', '#e9c46a', '#457b9d'];
  const rnd = seededRandom(55);
  for (let shelf = 0; shelf < 2; shelf++) {
    const baseY = shelf === 0 ? 372 : 438;
    let x = 40;
    while (x < 158) {
      const w = 11 + rnd() * 7;
      const h = 40 + rnd() * 14;
      let c = bookColors[Math.floor(rnd() * bookColors.length)];
      if (shelf === 0 && x > 60 && x < 84 && v.has('book-swap')) c = '#ffd23f';
      if (shelf === 0 && x > 60 && x < 84 && !v.has('book-swap')) c = '#6c4ab6';
      fillRounded(g, x, baseY - h, w, h, 2, c);
      g.fillStyle = 'rgba(255,255,255,0.5)';
      g.fillRect(x + 2, baseY - h + 6, w - 4, 2.4);
      x += w + 2.5;
    }
    g.fillStyle = '#8a5a2b';
    g.fillRect(32, baseY, 140, 6);
  }
  // cookie jar on top shelf end
  fillRounded(g, 138, 330, 26, 36, 6, 'rgba(200,230,240,0.75)');
  circle(g, 146, 348, 6, '#c98d4e'); circle(g, 156, 356, 5.4, '#b87b3e'); circle(g, 148, 360, 5, '#c98d4e');
  fillRounded(g, 136, 324, 30, 8, 3, '#e4572e');
}

function paintCounter(g, v) {
  fillRounded(g, 458, 306, 168, 144, 10, '#a06a35');
  fillRounded(g, 458, 306, 168, 18, 8, '#c98d4e');
  g.strokeStyle = 'rgba(90,55,20,0.4)'; g.lineWidth = 2;
  for (let x = 486; x < 620; x += 28) { g.beginPath(); g.moveTo(x, 330); g.lineTo(x, 444); g.stroke(); }
  // cake stand with layered cake
  softShadow(g, 522, 312, 44, 6, 0.2);
  g.fillStyle = '#d9d3c3';
  g.beginPath(); g.ellipse(522, 306, 46, 8, 0, 0, Math.PI * 2); g.fill();
  g.fillRect(518, 306, 8, 8);
  fillRounded(g, 488, 286, 68, 20, 6, '#fff3d6');
  fillRounded(g, 488, 286, 68, 8, 4, '#ff7bac');
  fillRounded(g, 496, 268, 52, 19, 6, '#ffe9b8');
  fillRounded(g, 496, 268, 52, 7, 4, '#ff9f1c');
  const cherries = v.has('cherry-gone') ? [[506, 264], [538, 264]] : [[506, 264], [522, 260], [538, 264]];
  for (const [x, y] of cherries) {
    circle(g, x, y, 5.6, '#d90429');
    circle(g, x - 1.8, y - 1.8, 1.7, 'rgba(255,255,255,0.7)');
  }
  // cupcake row + teapot on counter
  for (const [x, c] of [[584, '#c77dff'], [606, '#7bd88f']]) {
    g.fillStyle = '#f2cc8f';
    g.beginPath(); g.moveTo(x - 9, 306); g.lineTo(x + 9, 306); g.lineTo(x + 6, 292); g.lineTo(x - 6, 292); g.closePath(); g.fill();
    circle(g, x, 290, 8, c);
    circle(g, x, 282, 3, '#d90429');
  }
  paintCat(g, 540, 268, 1.0, '#9aa5b1', '#5b6672', { eyes: v.has('cat-eyes') ? 'closed' : 'open' });
}

function paintTableSet(g, v, t) {
  // rug
  ellipse(g, 320, 448, 190, 30, '#b56576');
  ellipse(g, 320, 448, 160, 23, '#e5989b');
  ellipse(g, 320, 448, 128, 17, '#ffcdb2');
  // round table
  softShadow(g, 324, 438, 92, 10, 0.2);
  g.fillStyle = '#7c4a21'; g.fillRect(318, 398, 12, 38);
  ellipse(g, 324, 436, 30, 6, '#7c4a21');
  ellipse(g, 324, 396, 96, 20, '#a06a35');
  ellipse(g, 324, 391, 96, 20, '#c98d4e');
  ellipse(g, 324, 390, 80, 15, '#e3b06a');
  // teapot with swappable pattern
  const tx = 350, ty = 382;
  ellipse(g, tx, ty + 2, 22, 15, '#6c4ab6');
  g.beginPath(); g.moveTo(tx - 20, ty - 2); g.quadraticCurveTo(tx - 32, ty - 8, tx - 30, ty + 2); g.quadraticCurveTo(tx - 26, ty + 6, tx - 19, ty + 5); g.closePath();
  g.fillStyle = '#5a3d99'; g.fill();
  g.strokeStyle = '#5a3d99'; g.lineWidth = 4;
  g.beginPath(); g.arc(tx + 22, ty, 8, -Math.PI / 2.4, Math.PI / 2.4); g.stroke();
  circle(g, tx, ty - 14, 5, '#ffd23f');
  g.fillStyle = '#5a3d99'; g.fillRect(tx - 9, ty - 13, 18, 4);
  if (v.has('teapot-pattern')) {
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3;
    for (const dy of [-6, 1, 8]) { g.beginPath(); g.moveTo(tx - 17, ty + dy); g.lineTo(tx + 17, ty + dy); g.stroke(); }
  } else {
    for (const [dx, dy] of [[-10, -4], [0, 3], [10, -4], [-5, 8], [6, 8]]) circle(g, tx + dx, ty + dy, 2.6, 'rgba(255,255,255,0.9)');
  }
  // steam curls
  g.strokeStyle = 'rgba(255,255,255,0.65)'; g.lineWidth = 2.2;
  for (const dx of [-6, 4]) {
    g.beginPath();
    g.moveTo(tx + dx, ty - 20);
    g.quadraticCurveTo(tx + dx + Math.sin(t * 2 + dx) * 3, ty - 28, tx + dx, ty - 36);
    g.stroke();
  }
  // cups (one may be cleared away)
  const cup = (x, y, c) => {
    ellipse(g, x, y + 8, 13, 3.6, '#e8e2d4');
    fillRounded(g, x - 9, y - 6, 18, 13, 4, c);
    ellipse(g, x, y - 6, 9, 3, '#8a5a2b');
    g.strokeStyle = c; g.lineWidth = 2.6;
    g.beginPath(); g.arc(x + 11, y, 4.4, -Math.PI / 2, Math.PI / 2); g.stroke();
  };
  if (!v.has('cup-gone')) cup(298, 394, '#e4572e');
  cup(268, 402, '#1b998b');
  // plate of biscuits
  ellipse(g, 384, 398, 20, 6, '#e8e2d4');
  circle(g, 378, 394, 6.4, '#c98d4e'); circle(g, 390, 395, 5.8, '#b87b3e');
  circle(g, 378, 393, 1.4, '#5d3615'); circle(g, 390, 394, 1.3, '#5d3615');
  // chair + black cat
  fillRounded(g, 206, 356, 12, 66, 5, '#7c4a21');
  fillRounded(g, 206, 356, 52, 10, 5, '#7c4a21');
  fillRounded(g, 204, 398, 56, 9, 4, '#a06a35');
  paintCat(g, 232, 386, 0.92, '#3a3a44', '#1c1c22', { tailUp: Math.sin(t * 1.8) > -0.4 });
}

export function paintCafe(g, v, t) {
  g.fillStyle = verticalGradient(g, 0, H, [[0, '#ffe9c9'], [0.7, '#ffdfae'], [1, '#f7cf96']]);
  g.fillRect(0, 0, W, H);
  // wall pattern: faint dots
  const rnd = seededRandom(21);
  g.fillStyle = 'rgba(190,140,80,0.12)';
  for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * 330, 2.2, 0, Math.PI * 2); g.fill(); }
  // floor boards
  g.fillStyle = '#b07a3f'; g.fillRect(0, 440, W, 40);
  g.strokeStyle = 'rgba(90,55,20,0.35)'; g.lineWidth = 2;
  for (let x = 20; x < W; x += 46) { g.beginPath(); g.moveTo(x, 440); g.lineTo(x - 8, 480); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(0, 440, W, 4);
  paintStringLights(g, v, t);
  paintWindowView(g);
  paintMenuBoard(g, v);
  // hanging plants
  for (const [x, withFlower] of [[52, false], [596, true]]) {
    g.strokeStyle = 'rgba(70,50,30,0.6)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 96); g.stroke();
    fillRounded(g, x - 15, 96, 30, 20, 6, '#c96f4a');
    paintLeafTuft(g, x - 8, 108, 13, '#3d9b4f', '#2e7d32');
    paintLeafTuft(g, x + 9, 110, 12, '#57b96a', '#2e7d32');
    paintLeafTuft(g, x, 122, 11, '#3d9b4f', '#2e7d32');
    if (withFlower && !v.has('plant-flower')) paintFlower(g, 596, 146, 8, '#ff7bac', '#ffd23f');
    if (withFlower) paintFlower(g, 584, 132, 6, '#ffd23f', '#ff9f1c');
  }
  // window cat with bow, plant pot beside her
  fillRounded(g, 396, 276, 24, 18, 4, '#1b998b');
  paintLeafTuft(g, 408, 278, 11, '#3d9b4f', '#2e7d32');
  paintCat(g, 320, 266, 1.12, '#f2a541', '#b06a1e', { bow: v.has('bow-swap') ? '#1b998b' : '#e63946' });
  paintBookshelf(g, v);
  paintCounter(g, v);
  paintTableSet(g, v, t);
  // wall clock
  circle(g, 492, 120, 26, '#fff8ec');
  g.strokeStyle = '#7c4a21'; g.lineWidth = 4;
  g.beginPath(); g.arc(492, 120, 26, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#2e2a3a'; g.lineWidth = 2.6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(492, 120); g.lineTo(492, 104); g.stroke();
  g.beginPath(); g.moveTo(492, 120); g.lineTo(504, 126); g.stroke();
  circle(g, 492, 120, 2.6, '#e4572e');
  paperGrain(g, 14, 240, 0.035);
}
