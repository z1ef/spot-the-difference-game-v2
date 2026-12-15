// scene-harbor.js — Scene 3: Harbor at Dusk.
// A violet-and-amber harbour: lighthouse, sailboats, gulls and a pier.
// `v` holds the planted-difference ids active in picture B.

import { W, H, verticalGradient, radialGlow, fillRounded, circle, ellipse, softShadow, paperGrain, seededRandom } from './paint.js';

export const HARBOR_DIFFS = [
  { id: 'star-added', x: 92, y: 58, r: 26, label: 'a new star winked on' },
  { id: 'gull-gone', x: 152, y: 92, r: 30, label: 'a gull flew home' },
  { id: 'moon-flip', x: 562, y: 62, r: 30, label: 'the crescent moon turned' },
  { id: 'lamp-out', x: 542, y: 148, r: 30, label: 'the lighthouse lamp went out' },
  { id: 'flag-swap', x: 334, y: 250, r: 26, label: 'the boat flag changed colour' },
  { id: 'sail-stripe', x: 300, y: 306, r: 34, label: 'the sail lost its stripe' },
  { id: 'window-lit', x: 432, y: 332, r: 26, label: 'a harbour window lit up' },
  { id: 'buoy-swap', x: 202, y: 362, r: 26, label: 'the buoy was repainted' },
  { id: 'crate-extra', x: 124, y: 394, r: 30, label: 'an extra crate appeared' },
];

function paintGull(g, x, y, s, t, phase) {
  const flap = Math.sin(t * 4 + phase) * 4 * s;
  g.save();
  g.translate(x, y);
  g.strokeStyle = '#fdf6ec';
  g.lineWidth = 3.4 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(-14 * s, flap);
  g.quadraticCurveTo(-5 * s, -5 * s, 0, 0);
  g.quadraticCurveTo(5 * s, -5 * s, 14 * s, flap);
  g.stroke();
  ellipse(g, 0, 1.5 * s, 5 * s, 3 * s, '#fdf6ec');
  g.restore();
}

function paintSailboat(g, v, t) {
  const bob = Math.sin(t * 1.3) * 2.2;
  const x = 300, y = 336 + bob;
  // reflection
  g.fillStyle = 'rgba(255,255,255,0.10)';
  g.beginPath(); g.ellipse(x, y + 26, 52, 6, 0, 0, Math.PI * 2); g.fill();
  // mast + rigging
  g.strokeStyle = '#5d4037'; g.lineWidth = 3.4;
  g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x, y - 96); g.stroke();
  g.lineWidth = 1.4; g.strokeStyle = 'rgba(60,40,30,0.7)';
  g.beginPath(); g.moveTo(x, y - 94); g.lineTo(x - 46, y - 10); g.stroke();
  g.beginPath(); g.moveTo(x, y - 94); g.lineTo(x + 48, y - 10); g.stroke();
  // flag at the masthead
  g.beginPath();
  g.moveTo(x, y - 96);
  g.lineTo(x + 20, y - 91);
  g.lineTo(x, y - 86);
  g.closePath();
  g.fillStyle = v.has('flag-swap') ? '#3a86ff' : '#e63946';
  g.fill();
  // sails
  g.beginPath();
  g.moveTo(x + 3, y - 88);
  g.quadraticCurveTo(x + 34, y - 52, x + 44, y - 12);
  g.lineTo(x + 3, y - 12);
  g.closePath();
  g.fillStyle = '#fdf6ec'; g.fill();
  g.strokeStyle = 'rgba(160,130,90,0.5)'; g.lineWidth = 1.6; g.stroke();
  if (!v.has('sail-stripe')) {
    g.save();
    g.clip();
    g.fillStyle = '#e4572e';
    g.fillRect(x, y - 48, 48, 11);
    g.fillRect(x, y - 30, 48, 6);
    g.restore();
  }
  g.beginPath();
  g.moveTo(x - 3, y - 82);
  g.quadraticCurveTo(x - 26, y - 50, x - 40, y - 12);
  g.lineTo(x - 3, y - 12);
  g.closePath();
  g.fillStyle = '#ffe9b8'; g.fill(); g.stroke();
  // hull
  g.beginPath();
  g.moveTo(x - 52, y - 10);
  g.lineTo(x + 54, y - 10);
  g.quadraticCurveTo(x + 44, y + 12, x + 26, y + 14);
  g.lineTo(x - 28, y + 14);
  g.quadraticCurveTo(x - 44, y + 12, x - 52, y - 10);
  g.closePath();
  g.fillStyle = '#1b6ca8'; g.fill();
  g.fillStyle = '#ffd23f'; g.fillRect(x - 50, y - 12, 102, 4);
  circle(g, x - 22, y + 2, 3.6, '#fdf6ec');
  circle(g, x, y + 2, 3.6, '#fdf6ec');
  circle(g, x + 22, y + 2, 3.6, '#fdf6ec');
}

function paintLighthouse(g, v, t) {
  const x = 542;
  // rocks
  ellipse(g, x, 356, 66, 20, '#4a4458');
  ellipse(g, x - 30, 348, 34, 15, '#5c5570');
  ellipse(g, x + 34, 350, 30, 13, '#5c5570');
  // tower with bands
  g.beginPath();
  g.moveTo(x - 20, 350); g.lineTo(x - 13, 196); g.lineTo(x + 13, 196); g.lineTo(x + 20, 350); g.closePath();
  g.fillStyle = '#fdf6ec'; g.fill();
  g.save(); g.clip();
  g.fillStyle = '#e63946';
  g.fillRect(x - 22, 224, 44, 26);
  g.fillRect(x - 22, 282, 44, 26);
  g.fillRect(x - 22, 336, 44, 20);
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.fillRect(x + 4, 196, 18, 154);
  g.restore();
  g.strokeStyle = 'rgba(60,50,70,0.4)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x - 20, 350); g.lineTo(x - 13, 196); g.lineTo(x + 13, 196); g.lineTo(x + 20, 350); g.stroke();
  // door + window
  fillRounded(g, x - 6, 318, 12, 22, 5, '#5d4037');
  fillRounded(g, x - 4.5, 262, 9, 12, 3, '#ffd23f');
  // gallery + lamp room
  fillRounded(g, x - 18, 186, 36, 10, 3, '#3a3548');
  const lit = !v.has('lamp-out');
  if (lit) {
    const sweep = 0.5 + Math.sin(t * 0.7) * 0.18;
    g.fillStyle = 'rgba(255, 230, 150, 0.28)';
    g.beginPath();
    g.moveTo(x, 172);
    g.lineTo(x - 150, 140 + sweep * 40);
    g.lineTo(x - 150, 196 + sweep * 40);
    g.closePath(); g.fill();
    circle(g, x, 172, 26, radialGlow(g, x, 172, 28, 'rgba(255,240,180,0.75)', 'rgba(255,240,180,0)'));
  }
  fillRounded(g, x - 11, 160, 22, 26, 4, lit ? '#ffe98a' : '#6b7280');
  g.strokeStyle = '#3a3548'; g.lineWidth = 2.4;
  g.strokeRect(x - 11, 160, 22, 26);
  g.beginPath(); g.moveTo(x, 160); g.lineTo(x, 186); g.stroke();
  g.beginPath(); g.moveTo(x - 15, 160); g.lineTo(x, 142); g.lineTo(x + 15, 160); g.closePath();
  g.fillStyle = '#e63946'; g.fill();
  circle(g, x, 140, 3.4, '#3a3548');
}

function paintPier(g, v) {
  // planks
  g.fillStyle = '#8a5a2b';
  g.fillRect(0, 398, 238, 14);
  g.strokeStyle = 'rgba(70,40,15,0.5)'; g.lineWidth = 1.6;
  for (let x = 12; x < 238; x += 24) { g.beginPath(); g.moveTo(x, 398); g.lineTo(x, 412); g.stroke(); }
  for (const px of [26, 110, 196]) {
    g.fillStyle = '#6e451f'; g.fillRect(px, 412, 10, 42);
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(px, 412, 3, 42);
  }
  // crates
  const crate = (x, y, s) => {
    fillRounded(g, x, y, s, s, 3, '#c98d4e');
    g.strokeStyle = '#8a5a2b'; g.lineWidth = 2.2;
    g.strokeRect(x + 3, y + 3, s - 6, s - 6);
    g.beginPath(); g.moveTo(x + 3, y + 3); g.lineTo(x + s - 3, y + s - 3); g.stroke();
    g.beginPath(); g.moveTo(x + s - 3, y + 3); g.lineTo(x + 3, y + s - 3); g.stroke();
  };
  crate(88, 368, 30);
  crate(120, 376, 22);
  if (v.has('crate-extra')) crate(108, 346, 24);
  // barrel + coiled rope + lantern post
  fillRounded(g, 168, 366, 26, 34, 8, '#a06a35');
  g.strokeStyle = '#6e451f'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(168, 376); g.lineTo(194, 376); g.stroke();
  g.beginPath(); g.moveTo(168, 390); g.lineTo(194, 390); g.stroke();
  g.strokeStyle = '#e3c878'; g.lineWidth = 3;
  for (const r of [13, 9, 5]) { g.beginPath(); g.ellipse(52, 396, r, r * 0.42, 0, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#3a3548'; g.fillRect(218, 348, 5, 52);
  fillRounded(g, 211, 330, 19, 22, 4, '#ffe98a');
  g.strokeStyle = '#3a3548'; g.lineWidth = 2.2; g.strokeRect(211, 330, 19, 22);
  circle(g, 220, 341, 16, radialGlow(g, 220, 341, 18, 'rgba(255,240,180,0.6)', 'rgba(255,240,180,0)'));
}

export function paintHarbor(g, v, t) {
  // dusk sky
  g.fillStyle = verticalGradient(g, 0, 300, [[0, '#3b2d5c'], [0.35, '#7b4b94'], [0.68, '#e2703a'], [1, '#ffb703']]);
  g.fillRect(0, 0, W, 300);
  // stars
  const rnd = seededRandom(41);
  for (let i = 0; i < 34; i++) {
    const x = rnd() * W, y = rnd() * 130;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + i * 1.7));
    circle(g, x, y, 1.4, `rgba(255,250,220,${0.75 * tw})`);
  }
  if (v.has('star-added')) {
    g.fillStyle = '#fff7ae';
    g.beginPath();
    const cx = 92, cy = 58;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 4.5 : 11;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.fill();
    circle(g, cx, cy, 18, radialGlow(g, cx, cy, 20, 'rgba(255,247,174,0.5)', 'rgba(255,247,174,0)'));
  }
  // crescent moon (flippable)
  g.save();
  g.translate(562, 62);
  if (v.has('moon-flip')) g.scale(-1, 1);
  circle(g, 0, 0, 19, '#fdf0c0');
  circle(g, 8, -4, 16, '#4a3566');
  g.restore();
  // low sun + glow
  circle(g, 236, 292, 30, radialGlow(g, 236, 292, 90, 'rgba(255,200,80,0.85)', 'rgba(255,150,60,0)'));
  circle(g, 236, 292, 24, '#ffd76a');
  // clouds tinted by dusk: puffy banks with a lit upper rim
  for (const [x, y, s] of [[120, 150, 1], [420, 110, 0.8], [330, 190, 0.65]]) {
    ellipse(g, x, y + 3 * s, 54 * s, 13 * s, 'rgba(90,55,110,0.5)');
    ellipse(g, x - 24 * s, y - 3 * s, 26 * s, 10 * s, 'rgba(120,70,120,0.55)');
    ellipse(g, x + 4 * s, y - 7 * s, 30 * s, 12 * s, 'rgba(140,80,125,0.55)');
    ellipse(g, x + 30 * s, y - 2 * s, 22 * s, 9 * s, 'rgba(120,70,120,0.55)');
    ellipse(g, x - 4 * s, y - 10 * s, 34 * s, 7 * s, 'rgba(255,170,120,0.45)');
  }
  // gulls
  paintGull(g, 96, 128, 0.85, t, 0);
  if (!v.has('gull-gone')) paintGull(g, 152, 92, 1, t, 2.1);
  paintGull(g, 208, 140, 0.7, t, 4.2);
  // distant headland + harbour houses
  g.beginPath();
  g.moveTo(360, 300); g.quadraticCurveTo(440, 262, 520, 300); g.closePath();
  g.fillStyle = '#4a3a5e'; g.fill();
  const houses = [[398, 282], [424, 276], [450, 284], [476, 278]];
  houses.forEach(([x, y], i) => {
    g.fillStyle = '#5c4a72'; g.fillRect(x, y, 22, 20);
    g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + 11, y - 9); g.lineTo(x + 24, y); g.closePath();
    g.fillStyle = '#3a2d4c'; g.fill();
    const lit = i === 1 ? v.has('window-lit') : i % 2 === 0;
    g.fillStyle = lit ? '#ffd76a' : '#2e2440';
    g.fillRect(x + 4, y + 6, 5, 6);
    g.fillRect(x + 13, y + 6, 5, 6);
  });
  // sea
  g.fillStyle = verticalGradient(g, 296, H, [[0, '#e88ca0'], [0.12, '#7b6ba8'], [0.4, '#3e5c8a'], [1, '#274067']]);
  g.fillRect(0, 296, W, H - 296);
  // sun glitter path
  const rnd2 = seededRandom(97);
  for (let i = 0; i < 46; i++) {
    const y = 304 + rnd2() * 150;
    const spread = 14 + (y - 300) * 0.55;
    const x = 236 + (rnd2() - 0.5) * 2 * spread + Math.sin(t * 2 + i) * 3;
    const w = 8 + rnd2() * 22;
    g.fillStyle = `rgba(255, 205, 110, ${0.25 + rnd2() * 0.4})`;
    g.fillRect(x - w / 2, y, w, 2.4);
  }
  // wave lines
  g.strokeStyle = 'rgba(220,235,255,0.28)'; g.lineWidth = 2;
  for (let row = 0; row < 6; row++) {
    const y = 330 + row * 24;
    g.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const yy = y + Math.sin(x * 0.05 + t * 1.6 + row * 1.3) * 2.4;
      x === 0 ? g.moveTo(x, yy) : g.lineTo(x, yy);
    }
    g.stroke();
  }
  paintSailboat(g, v, t);
  // small rowboat
  const rbob = Math.sin(t * 1.1 + 2) * 1.8;
  g.beginPath();
  g.moveTo(392, 392 + rbob); g.lineTo(446, 392 + rbob);
  g.quadraticCurveTo(438, 406 + rbob, 424, 407 + rbob);
  g.lineTo(406, 407 + rbob);
  g.quadraticCurveTo(396, 404 + rbob, 392, 392 + rbob);
  g.closePath();
  g.fillStyle = '#e4572e'; g.fill();
  g.strokeStyle = '#5d4037'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(430, 394 + rbob); g.lineTo(452, 380 + rbob); g.stroke();
  // buoy
  const bbob = Math.sin(t * 1.7) * 2;
  g.beginPath();
  g.moveTo(202, 344 + bbob); g.lineTo(214, 368 + bbob); g.lineTo(190, 368 + bbob); g.closePath();
  g.fillStyle = v.has('buoy-swap') ? '#ffd23f' : '#e63946'; g.fill();
  g.fillStyle = '#fdf6ec'; g.fillRect(196, 356 + bbob, 12, 5);
  circle(g, 202, 342 + bbob, 3.4, '#3a3548');
  paintLighthouse(g, v, t);
  paintPier(g, v);
  paperGrain(g, 23, 220, 0.03);
}
