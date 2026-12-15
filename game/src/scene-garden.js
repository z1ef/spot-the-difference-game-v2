// scene-garden.js — Scene 1: Sunny Garden.
// A storybook cottage garden painted from layered gradients and props.
// `v` holds the planted-difference ids active in picture B.

import { W, H, verticalGradient, radialGlow, fillRounded, circle, ellipse, softShadow, paperGrain, paintCloud, paintFlower, paintLeafTuft, seededRandom } from './paint.js';

export const GARDEN_DIFFS = [
  { id: 'sun-wink', x: 522, y: 82, r: 40, label: 'the sun winks' },
  { id: 'cloud-gone', x: 118, y: 68, r: 42, label: 'a little cloud vanished' },
  { id: 'butterfly-moved', x: 356, y: 176, r: 56, label: 'the butterfly flew on' },
  { id: 'apple-gone', x: 452, y: 166, r: 32, label: 'an apple was picked' },
  { id: 'wreath-gone', x: 196, y: 284, r: 32, label: 'the door wreath is gone' },
  { id: 'picket-teal', x: 394, y: 340, r: 28, label: 'one picket turned teal' },
  { id: 'flower-swap', x: 150, y: 430, r: 30, label: 'a flower changed colour' },
  { id: 'can-gone', x: 302, y: 410, r: 32, label: 'the watering can moved' },
];

function paintSun(g, v, t) {
  const x = 522, y = 82;
  g.save();
  g.translate(x, y);
  g.rotate(Math.sin(t * 0.25) * 0.05);
  g.fillStyle = 'rgba(255, 205, 66, 0.5)';
  for (let i = 0; i < 12; i++) {
    g.save();
    g.rotate((i / 12) * Math.PI * 2);
    g.beginPath();
    g.moveTo(-6, -34);
    g.lineTo(0, -52);
    g.lineTo(6, -34);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.restore();
  circle(g, x, y, 34, radialGlow(g, x - 8, y - 10, 40, '#ffe98a', '#ffb703'));
  g.strokeStyle = '#e8890c';
  g.lineWidth = 2.5;
  g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2); g.stroke();
  // face
  g.strokeStyle = '#8a5a00';
  g.lineWidth = 2.6;
  g.lineCap = 'round';
  if (v.has('sun-wink')) {
    g.beginPath(); g.moveTo(x - 16, y - 4); g.lineTo(x - 6, y - 4); g.stroke();
    circle(g, x + 11, y - 4, 3, '#8a5a00');
    g.beginPath(); g.arc(x + 1, y + 5, 9, 0.1 * Math.PI, 0.75 * Math.PI); g.stroke();
  } else {
    circle(g, x - 11, y - 4, 3, '#8a5a00');
    circle(g, x + 11, y - 4, 3, '#8a5a00');
    g.beginPath(); g.arc(x, y + 4, 10, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
  ellipse(g, x - 20, y + 5, 5, 3.4, 'rgba(255,120,90,0.55)');
  ellipse(g, x + 20, y + 5, 5, 3.4, 'rgba(255,120,90,0.55)');
}

function paintCottage(g, v, t) {
  // walls with plank shading
  fillRounded(g, 92, 216, 208, 128, 8, verticalGradient(g, 216, 344, [[0, '#fff3d6'], [1, '#f7ddab']]));
  g.strokeStyle = 'rgba(190,150,90,0.35)';
  g.lineWidth = 1.4;
  for (let y = 238; y < 340; y += 18) { g.beginPath(); g.moveTo(96, y); g.lineTo(296, y); g.stroke(); }
  // chimney + smoke curls
  fillRounded(g, 244, 138, 30, 58, 4, '#c96f4a');
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.fillRect(244, 156, 30, 4); g.fillRect(244, 174, 30, 4);
  fillRounded(g, 240, 132, 38, 10, 3, '#a8542f');
  g.strokeStyle = 'rgba(255,255,255,0.75)';
  g.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const yy = 122 - i * 16 - Math.sin(t * 1.4 + i) * 2;
    g.beginPath();
    g.arc(258 + Math.sin(t + i * 1.7) * 4, yy, 6 + i * 2.5, Math.PI * 0.2, Math.PI * 1.5);
    g.stroke();
  }
  // roof with tile rows
  g.beginPath();
  g.moveTo(72, 222); g.lineTo(196, 140); g.lineTo(320, 222); g.closePath();
  g.fillStyle = verticalGradient(g, 140, 222, [[0, '#e4572e'], [1, '#c73e1d']]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = 'rgba(120,30,10,0.35)';
  g.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const y = 168 + row * 13;
    for (let x = 84 + (row % 2) * 11; x < 316; x += 22) {
      g.beginPath(); g.arc(x, y, 10, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke();
    }
  }
  g.restore();
  g.strokeStyle = '#8f2d12'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(72, 222); g.lineTo(196, 140); g.lineTo(320, 222); g.stroke();
  // round attic window
  circle(g, 196, 192, 14, '#bfe7f5');
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 3;
  g.beginPath(); g.arc(196, 192, 14, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(182, 192); g.lineTo(210, 192); g.moveTo(196, 178); g.lineTo(196, 206); g.stroke();
  // door
  fillRounded(g, 176, 262, 42, 82, 16, '#7c4a21');
  g.strokeStyle = '#5d3615'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(197, 266); g.lineTo(197, 340); g.stroke();
  circle(g, 210, 306, 3.4, '#ffd23f');
  if (!v.has('wreath-gone')) {
    g.strokeStyle = '#2e7d32'; g.lineWidth = 6;
    g.beginPath(); g.arc(196, 284, 11, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circle(g, 196 + Math.cos(a) * 11, 284 + Math.sin(a) * 11, 2.6, i % 2 ? '#e4572e' : '#ffd23f');
    }
  }
  // windows with curtains and flower boxes
  for (const wx of [112, 238]) {
    fillRounded(g, wx, 252, 40, 44, 5, '#bfe7f5');
    g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(wx + 3, 255); g.lineTo(wx + 15, 255); g.lineTo(wx + 10, 278); g.lineTo(wx + 3, 278); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(wx + 37, 255); g.lineTo(wx + 25, 255); g.lineTo(wx + 30, 278); g.lineTo(wx + 37, 278); g.closePath(); g.fill();
    g.strokeStyle = '#8a5a2b'; g.lineWidth = 3;
    g.strokeRect(wx, 252, 40, 44);
    g.beginPath(); g.moveTo(wx + 20, 252); g.lineTo(wx + 20, 296); g.stroke();
    fillRounded(g, wx - 3, 296, 46, 10, 3, '#a8542f');
    paintFlower(g, wx + 8, 294, 5, '#ff7bac', '#ffd23f');
    paintFlower(g, wx + 20, 292, 5.5, '#ff9f1c', '#fff3b0');
    paintFlower(g, wx + 32, 294, 5, '#c77dff', '#ffd23f');
  }
  softShadow(g, 196, 348, 118, 10, 0.14);
}

function paintTree(g, v) {
  // trunk with bark strokes
  g.beginPath();
  g.moveTo(486, 352); g.quadraticCurveTo(494, 290, 490, 238);
  g.lineTo(508, 238); g.quadraticCurveTo(506, 292, 516, 352); g.closePath();
  g.fillStyle = '#8a5a2b'; g.fill();
  g.strokeStyle = 'rgba(80,45,15,0.5)'; g.lineWidth = 2;
  for (const bx of [494, 500, 507]) {
    g.beginPath(); g.moveTo(bx, 344); g.quadraticCurveTo(bx + 2, 300, bx - 1, 258); g.stroke();
  }
  g.beginPath(); g.moveTo(496, 262); g.quadraticCurveTo(466, 240, 448, 214); g.stroke();
  g.beginPath(); g.moveTo(504, 258); g.quadraticCurveTo(534, 238, 550, 212); g.stroke();
  // layered canopy
  const blobs = [[500, 168, 62], [452, 196, 44], [550, 194, 46], [476, 140, 40], [528, 142, 40], [500, 204, 48]];
  for (const [x, y, r] of blobs) circle(g, x, y, r, '#3d9b4f');
  for (const [x, y, r] of blobs) circle(g, x - r * 0.22, y - r * 0.24, r * 0.62, '#57b96a');
  const rnd = seededRandom(77);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, d = rnd() * 62;
    circle(g, 500 + Math.cos(a) * d, 176 + Math.sin(a) * d * 0.72, 3 + rnd() * 3, 'rgba(255,255,255,0.16)');
  }
  // apples
  const apples = [[452, 166], [492, 128], [540, 162], [520, 206], [468, 212], [556, 196], [500, 168]];
  for (const [x, y] of apples) {
    if (x === 452 && y === 166 && v.has('apple-gone')) continue;
    circle(g, x, y, 8, '#e63946');
    circle(g, x - 2.6, y - 2.6, 2.4, 'rgba(255,255,255,0.65)');
    g.strokeStyle = '#5d3615'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x, y - 7); g.quadraticCurveTo(x + 2, y - 11, x + 5, y - 12); g.stroke();
    ellipse(g, x + 6, y - 10, 4, 2.2, '#57b96a', -0.5);
  }
  softShadow(g, 502, 356, 66, 9, 0.16);
}

function paintFence(g, v) {
  g.fillStyle = '#fff8ec';
  g.fillRect(0, 330, W, 7);
  g.fillRect(0, 352, W, 7);
  for (let x = 6; x < W; x += 24) {
    const teal = v.has('picket-teal') && x >= 384 && x < 408;
    g.fillStyle = teal ? '#1b998b' : '#fff8ec';
    g.beginPath();
    g.moveTo(x, 368); g.lineTo(x, 322); g.lineTo(x + 8, 312); g.lineTo(x + 16, 322); g.lineTo(x + 16, 368);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,130,90,0.45)'; g.lineWidth = 1.2; g.stroke();
    circle(g, x + 8, 334, 1.4, 'rgba(120,90,50,0.6)');
  }
}

function paintButterfly(g, v, t) {
  const [x, y] = v.has('butterfly-moved') ? [388, 204] : [324, 148];
  const flap = 0.55 + Math.abs(Math.sin(t * 7)) * 0.45;
  g.save();
  g.translate(x, y);
  g.rotate(-0.25);
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side * flap, 1);
    ellipse(g, 11, -5, 12, 8, '#c77dff', -0.5);
    ellipse(g, 9, 6, 9, 6.5, '#ff7bac', 0.4);
    circle(g, 12, -6, 2.6, '#ffd23f');
    g.restore();
  }
  ellipse(g, 0, 0, 3, 10, '#3a2b4f');
  circle(g, 0, -11, 3.6, '#3a2b4f');
  g.strokeStyle = '#3a2b4f'; g.lineWidth = 1.4;
  g.beginPath(); g.moveTo(0, -13); g.quadraticCurveTo(-6, -20, -9, -19); g.stroke();
  g.beginPath(); g.moveTo(0, -13); g.quadraticCurveTo(6, -20, 9, -19); g.stroke();
  g.restore();
}

export function paintGarden(g, v, t) {
  // sky + distant hills
  g.fillStyle = verticalGradient(g, 0, 330, [[0, '#7ec8f7'], [0.55, '#aee3ff'], [1, '#dff6ff']]);
  g.fillRect(0, 0, W, 330);
  ellipse(g, 90, 336, 260, 66, '#9ed69a');
  ellipse(g, 540, 340, 280, 74, '#8ccc84');
  paintSun(g, v, t);
  // Drifting clouds sway around fixed lanes so they can never drift over
  // (and mask) the little cloud that is itself a planted difference.
  paintCloud(g, 306 + Math.sin(t * 0.35) * 16, 52, 0.9);
  paintCloud(g, 436 + Math.sin(t * 0.28 + 2) * 13, 112, 0.68);
  if (!v.has('cloud-gone')) paintCloud(g, 118, 68, 0.62);
  // birds
  g.strokeStyle = 'rgba(46,42,58,0.65)'; g.lineWidth = 2; g.lineCap = 'round';
  for (const [bx, by, s] of [[250, 84, 1], [286, 104, 0.75]]) {
    const flap = Math.sin(t * 5 + bx) * 3;
    g.beginPath();
    g.moveTo(bx - 8 * s, by + flap); g.quadraticCurveTo(bx - 2 * s, by - 4 * s, bx, by);
    g.quadraticCurveTo(bx + 2 * s, by - 4 * s, bx + 8 * s, by + flap);
    g.stroke();
  }
  paintCottage(g, v, t);
  paintTree(g, v);
  // birdhouse on a pole
  g.fillStyle = '#8a5a2b'; g.fillRect(352, 268, 6, 88);
  fillRounded(g, 336, 232, 38, 38, 5, '#f2a541');
  g.beginPath(); g.moveTo(330, 236); g.lineTo(355, 214); g.lineTo(380, 236); g.closePath();
  g.fillStyle = '#c73e1d'; g.fill();
  circle(g, 355, 248, 7, '#5d3615');
  g.fillStyle = '#8a5a2b'; g.fillRect(348, 258, 14, 4);
  paintFence(g, v);
  // lawn
  g.fillStyle = verticalGradient(g, 360, H, [[0, '#7ec850'], [1, '#4da33a']]);
  g.fillRect(0, 366, W, H - 366);
  const rnd = seededRandom(31);
  g.strokeStyle = 'rgba(30,110,40,0.55)'; g.lineWidth = 1.6;
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = 372 + rnd() * 100;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - 7, x + 5, y - 9); g.stroke();
  }
  // stone path from the door
  const stones = [[196, 362, 30, 10], [206, 386, 34, 11], [222, 414, 38, 12], [244, 444, 44, 13]];
  for (const [x, y, rx, ry] of stones) {
    ellipse(g, x, y, rx, ry, '#cfc4ae');
    ellipse(g, x - 4, y - 2, rx * 0.7, ry * 0.6, '#e2d8c2');
  }
  // flower beds
  const bedFlowers = [
    [52, 404, '#ff7bac'], [84, 424, '#ff9f1c'], [118, 406, '#c77dff'], [150, 430, '#ff7bac'],
    [182, 410, '#ffd23f'], [92, 448, '#ff5d8f'], [140, 456, '#ff9f1c'], [196, 448, '#c77dff'],
    [420, 416, '#ff7bac'], [456, 438, '#ffd23f'], [492, 414, '#ff9f1c'], [532, 440, '#c77dff'],
    [572, 416, '#ff5d8f'], [602, 446, '#ffd23f'], [446, 462, '#ff7bac'], [548, 464, '#ff9f1c'],
  ];
  for (const [x, y, c] of bedFlowers) {
    paintLeafTuft(g, x, y + 6, 11, '#3d9b4f', '#2e7d32');
    const color = (x === 150 && y === 430 && v.has('flower-swap')) ? '#7b2ff7' : c;
    paintFlower(g, x, y, 8.5, color, '#fff3b0');
  }
  // bush with berries
  for (const [x, y, r] of [[322, 372, 26], [348, 364, 20], [300, 366, 18]]) circle(g, x, y, r, '#2e8b47');
  for (const [x, y] of [[312, 362], [334, 372], [348, 356], [322, 378]]) circle(g, x, y, 3.4, '#e63946');
  // watering can
  if (!v.has('can-gone')) {
    softShadow(g, 302, 426, 26, 5, 0.2);
    fillRounded(g, 284, 398, 34, 24, 6, '#1b998b');
    g.beginPath(); g.moveTo(284, 404); g.lineTo(264, 394); g.lineTo(260, 402); g.lineTo(284, 412); g.closePath();
    g.fillStyle = '#14806f'; g.fill();
    circle(g, 259, 398, 5, '#0f6659');
    g.strokeStyle = '#0f6659'; g.lineWidth = 3.4;
    g.beginPath(); g.arc(301, 398, 11, Math.PI, 0); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(288, 402, 5, 16);
  }
  // mushrooms + ladybug
  for (const [x, y, s] of [[70, 462, 1], [588, 392, 0.8]]) {
    g.fillStyle = '#fff3d6'; g.fillRect(x - 3 * s, y, 6 * s, 9 * s);
    g.beginPath(); g.arc(x, y, 9 * s, Math.PI, 0); g.fillStyle = '#e63946'; g.fill();
    circle(g, x - 3 * s, y - 4 * s, 1.8 * s, '#fff');
    circle(g, x + 3.5 * s, y - 3 * s, 1.4 * s, '#fff');
  }
  circle(g, 404, 452, 6, '#e63946');
  g.strokeStyle = '#2e2a3a'; g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(404, 446); g.lineTo(404, 458); g.stroke();
  circle(g, 404, 445, 3, '#2e2a3a');
  paintButterfly(g, v, t);
  paperGrain(g, 9, 260, 0.04);
}
