// game.js — Twin Tales engine: state, marking, hints, scoring, keyboard
// play, the magnifier and the per-frame render of both painted panels.

import { W, H } from './paint.js';
import { SCENES, DIFFICULTIES } from './scenes.js';
import { playFind, playWrong, playHint, playWin, playGameOver, setMuted } from './sound.js';

export const state = {
  sceneIndex: 0,
  difficulty: 'casual',
  found: new Set(),
  completedScenes: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  score: 0,
  sceneScoreStart: 0,
  elapsed: 0,
  running: false,
  paused: false,
  over: false,
  won: false,
  timeBonus: 0,
  cursor: { panel: 0, x: W / 2, y: H / 2, visible: false },
  mouse: { panel: -1, x: 0, y: 0 },
  magnifier: false,
  hintPulse: null,
  wrongMarks: [],
  foundAt: new Map(),
  frozenTime: null,
  onEvent: null,
};

const artCanvases = [document.createElement('canvas'), document.createElement('canvas')];
for (const c of artCanvases) { c.width = W; c.height = H; }

export function scene() { return SCENES[state.sceneIndex]; }
export function difficulty() { return DIFFICULTIES[state.difficulty]; }
export function remainingCount() { return scene().diffs.length - state.found.size; }

function emit(kind, detail) {
  if (state.onEvent) state.onEvent(kind, detail);
}

export function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = 0;
  state.hintsLeft = difficulty().hints;
  state.elapsed = 0;
  state.running = true;
  state.paused = false;
  state.over = false;
  state.won = false;
  state.timeBonus = 0;
  state.hintPulse = null;
  state.wrongMarks = [];
  state.cursor = { panel: 0, x: W / 2, y: H / 2, visible: false };
  if (!keepScore) state.score = 0;
  state.sceneScoreStart = state.score;
  emit('scene-start');
}

export function restartScene() {
  state.score = state.sceneScoreStart;
  startScene(state.sceneIndex);
}

export function setPaused(value) {
  if (!state.running || state.over) return;
  state.paused = value;
  emit('pause', value);
}

export function togglePause() { setPaused(!state.paused); }

export function setDifficulty(name) {
  state.difficulty = name;
  state.hintsLeft = difficulty().hints;
  emit('hud');
}

function addScore(points) {
  state.score = Math.max(0, state.score + Math.round(points));
}

/** Test one mark (from a click or the keyboard ring) against the scene. */
export function markAt(panel, x, y) {
  if (!state.running || state.paused || state.over) return 'ignored';
  const hitR = (d) => d.r * difficulty().hitScale;
  const hit = scene().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= hitR(d),
  );
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, performance.now());
    addScore(100 * difficulty().scoreScale);
    playFind();
    emit('found', hit);
    if (state.found.size === scene().diffs.length) winScene();
    emit('hud');
    return 'found';
  }
  state.mistakes += 1;
  addScore(-25);
  state.wrongMarks.push({ panel, x, y, until: performance.now() + 650 });
  playWrong();
  emit('wrong', { panel, x, y });
  if (state.mistakes >= difficulty().guesses) {
    state.over = true;
    state.running = false;
    playGameOver();
    emit('game-over');
  }
  emit('hud');
  return 'wrong';
}

function winScene() {
  state.won = true;
  state.over = true;
  state.running = false;
  state.completedScenes.add(state.sceneIndex);
  state.timeBonus = Math.max(0, Math.round((300 - state.elapsed) * 2 * difficulty().scoreScale));
  addScore(state.timeBonus);
  playWin();
  emit('win');
}

export function starCount() {
  if (state.mistakes === 0) return 3;
  if (state.mistakes <= 2) return 2;
  return 1;
}

/** Spend a hint: pulse a ring around one still-hidden difference. */
export function useHint() {
  if (!state.running || state.paused || state.over) return false;
  const hidden = scene().diffs.filter((d) => !state.found.has(d.id));
  if (state.hintsLeft <= 0 || hidden.length === 0) return false;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  addScore(-30);
  state.hintPulse = { id: pick.id, until: performance.now() + 1800 };
  playHint();
  emit('hint', pick);
  emit('hud');
  return true;
}

export function toggleMagnifier() {
  state.magnifier = !state.magnifier;
  emit('magnifier', state.magnifier);
}

export function toggleSound() {
  state.muted = !state.muted;
  setMuted(state.muted);
  emit('sound', state.muted);
}
state.muted = false;

// ---------------------------------------------------------------- rendering

function drawFoundRing(g, d, now) {
  const at = state.foundAt.get(d.id) ?? now;
  const pop = Math.min(1, (now - at) / 260);
  const ease = 1 - Math.pow(1 - pop, 3);
  const r = d.r * 0.72 * (0.55 + 0.45 * ease) + Math.sin(now / 420) * 1.2;
  g.save();
  g.beginPath();
  g.arc(d.x, d.y, r + 3.5, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(46,42,58,0.85)';
  g.lineWidth = 6.5;
  g.stroke();
  g.beginPath();
  g.arc(d.x, d.y, r + 3.5, 0, Math.PI * 2);
  g.strokeStyle = '#ffd23f';
  g.lineWidth = 3.6;
  g.stroke();
  // check badge at the ring's top-right
  const bx = d.x + (r + 3.5) * 0.72;
  const by = d.y - (r + 3.5) * 0.72;
  g.beginPath(); g.arc(bx, by, 10, 0, Math.PI * 2);
  g.fillStyle = '#1b998b'; g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 2.2; g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(bx - 4.6, by + 0.4);
  g.lineTo(bx - 1.2, by + 3.8);
  g.lineTo(bx + 4.8, by - 3.4);
  g.stroke();
  g.restore();
}

function drawHintPulse(g, d, now) {
  const left = state.hintPulse.until - now;
  const phase = (1800 - left) / 1800;
  const r = d.r * (0.5 + 0.35 * Math.sin(phase * Math.PI * 4));
  g.save();
  g.globalAlpha = Math.min(1, left / 300);
  g.beginPath(); g.arc(d.x, d.y, Math.max(10, r), 0, Math.PI * 2);
  g.strokeStyle = '#6c4ab6'; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.arc(d.x, d.y, Math.max(10, r) + 7, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 2; g.stroke();
  g.restore();
}

function drawWrongMark(g, mark, now) {
  const left = mark.until - now;
  if (left <= 0) return;
  g.save();
  g.globalAlpha = Math.min(1, left / 220);
  g.strokeStyle = '#e63946';
  g.lineWidth = 5;
  g.lineCap = 'round';
  const s = 11;
  g.beginPath();
  g.moveTo(mark.x - s, mark.y - s); g.lineTo(mark.x + s, mark.y + s);
  g.moveTo(mark.x + s, mark.y - s); g.lineTo(mark.x - s, mark.y + s);
  g.stroke();
  g.beginPath(); g.arc(mark.x, mark.y, 17, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(230,57,70,0.55)'; g.lineWidth = 2.6; g.stroke();
  g.restore();
}

function drawCursorRing(g, now) {
  const c = state.cursor;
  g.save();
  const r = 20 + Math.sin(now / 240) * 2;
  g.beginPath(); g.arc(c.x, c.y, r, 0, Math.PI * 2);
  g.strokeStyle = '#6c4ab6'; g.lineWidth = 3.4; g.stroke();
  g.beginPath(); g.arc(c.x, c.y, r + 4, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 1.8; g.stroke();
  g.fillStyle = '#6c4ab6';
  g.beginPath(); g.arc(c.x, c.y, 2.6, 0, Math.PI * 2); g.fill();
  g.restore();
}

function drawMagnifier(g, panel, art) {
  const m = state.mouse;
  if (!state.magnifier || m.panel !== panel) return;
  const R = 74;
  const zoom = 2.1;
  const srcW = (R * 2) / zoom;
  const sx = Math.max(0, Math.min(W - srcW, m.x - srcW / 2));
  const sy = Math.max(0, Math.min(H - srcW, m.y - srcW / 2));
  g.save();
  g.beginPath(); g.arc(m.x, m.y, R, 0, Math.PI * 2); g.clip();
  g.drawImage(art, sx, sy, srcW, srcW, m.x - R, m.y - R, R * 2, R * 2);
  g.restore();
  g.save();
  g.beginPath(); g.arc(m.x, m.y, R, 0, Math.PI * 2);
  g.strokeStyle = '#2e2a3a'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.arc(m.x, m.y, R - 3, 0, Math.PI * 2);
  g.strokeStyle = '#ffd23f'; g.lineWidth = 2.4; g.stroke();
  g.strokeStyle = '#2e2a3a'; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(m.x + R * 0.72, m.y + R * 0.72);
  g.lineTo(m.x + R * 1.12, m.y + R * 1.12);
  g.stroke();
  g.restore();
}

function drawPausedVeil(g) {
  g.save();
  g.fillStyle = 'rgba(46,42,58,0.45)';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff7e8';
  g.font = 'bold 34px "Trebuchet MS", sans-serif';
  g.textAlign = 'center';
  g.fillText('Paused', W / 2, H / 2 - 6);
  g.font = '16px "Trebuchet MS", sans-serif';
  g.fillText('press P or the Pause button to keep hunting', W / 2, H / 2 + 24);
  g.restore();
}

/** Paint both panels for this frame: art first, then markers on top. */
export function renderPanels(canvases, nowMs) {
  const t = state.frozenTime ?? nowMs / 1000;
  const now = performance.now();
  const allIds = new Set(scene().diffs.map((d) => d.id));
  const variants = [new Set(), allIds];
  for (let panel = 0; panel < 2; panel++) {
    const art = artCanvases[panel];
    const ag = art.getContext('2d');
    ag.clearRect(0, 0, W, H);
    scene().paint(ag, variants[panel], t);
    const g = canvases[panel].getContext('2d');
    g.clearRect(0, 0, W, H);
    g.drawImage(art, 0, 0);
    for (const d of scene().diffs) {
      if (state.found.has(d.id)) drawFoundRing(g, d, now);
    }
    if (state.hintPulse && now < state.hintPulse.until) {
      const d = scene().diffs.find((x) => x.id === state.hintPulse.id);
      if (d && !state.found.has(d.id)) drawHintPulse(g, d, now);
    } else if (state.hintPulse) {
      state.hintPulse = null;
    }
    for (const mark of state.wrongMarks) {
      if (mark.panel === panel) drawWrongMark(g, mark, now);
    }
    if (state.cursor.visible && state.cursor.panel === panel && !state.over) drawCursorRing(g, now);
    drawMagnifier(g, panel, art);
    if (state.paused) drawPausedVeil(g);
  }
  state.wrongMarks = state.wrongMarks.filter((m) => m.until > now);
}

// ------------------------------------------------------------------- input

export function canvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * W,
    y: ((clientY - rect.top) / rect.height) * H,
  };
}

export function bindPanelInput(canvases) {
  canvases.forEach((canvas, panel) => {
    canvas.addEventListener('pointermove', (e) => {
      const p = canvasPoint(canvas, e.clientX, e.clientY);
      state.mouse = { panel, x: p.x, y: p.y };
    });
    canvas.addEventListener('pointerleave', () => {
      if (state.mouse.panel === panel) state.mouse.panel = -1;
    });
    canvas.addEventListener('click', (e) => {
      const p = canvasPoint(canvas, e.clientX, e.clientY);
      state.cursor = { panel, x: p.x, y: p.y, visible: state.cursor.visible };
      markAt(panel, p.x, p.y);
    });
  });
}

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
  A: [-1, 0], D: [1, 0], W: [0, -1], S: [0, 1],
};

export function handleKey(e) {
  const key = e.key;
  if (key === 'Tab') {
    e.preventDefault();
    state.cursor.panel = 1 - state.cursor.panel;
    state.cursor.visible = true;
    emit('cursor-panel', state.cursor.panel);
    return;
  }
  const move = MOVE_KEYS[key];
  if (move) {
    e.preventDefault();
    const step = e.shiftKey ? 4 : 15;
    state.cursor.x = Math.max(8, Math.min(W - 8, state.cursor.x + move[0] * step));
    state.cursor.y = Math.max(8, Math.min(H - 8, state.cursor.y + move[1] * step));
    state.cursor.visible = true;
    return;
  }
  switch (key) {
    case 'Enter':
    case ' ':
      e.preventDefault();
      state.cursor.visible = true;
      markAt(state.cursor.panel, state.cursor.x, state.cursor.y);
      break;
    case 'h': case 'H': useHint(); break;
    case 'p': case 'P': togglePause(); break;
    case 'r': case 'R': if (state.running || state.over) restartScene(); break;
    case 'm': case 'M': toggleSound(); break;
    case 'z': case 'Z': toggleMagnifier(); break;
    default: break;
  }
}

/** Advance the scene clock; called once per animation frame. */
export function tick(dtSeconds) {
  if (state.running && !state.paused && !state.over) {
    state.elapsed += dtSeconds;
    emit('tick');
  }
}

export function formatTime(seconds) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
