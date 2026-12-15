// main.js — Twin Tales boot: HUD wiring, the title/win overlays, scene
// cards with live-painted thumbnails, confetti, and the frame loop.

import { SCENES } from './scenes.js';
import {
  state, scene, difficulty, remainingCount, startScene, restartScene,
  setPaused, setDifficulty, useHint, toggleMagnifier, toggleSound,
  starCount, renderPanels, bindPanelInput, handleKey, tick, formatTime,
} from './game.js';
import { playClick } from './sound.js';
import { applyShotStaging } from './shots.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('panel-left'), $('panel-right')];
const wraps = [$('panel-left-wrap'), $('panel-right-wrap')];
let selectedScene = 0;
let overlayMode = 'title';

const FIND_LINES = [
  'Found one — ringed on both pictures.',
  'Sharp eye! That one is marked.',
  'Yes! Another difference caught.',
  'Got it. The pair is giving up its secrets.',
];
const WRONG_LINES = [
  'Not there — that spot matches. A guess is spent.',
  'Nope, those two agree. Careful with guesses!',
  'That one is identical. Keep hunting.',
];

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function refreshHud() {
  const sc = scene();
  const diff = difficulty();
  $('stat-level').textContent = `${state.sceneIndex + 1} · ${sc.name}`;
  $('stat-remaining').textContent = String(remainingCount());
  $('stat-found').textContent = `found ${state.found.size} of ${sc.diffs.length}`;
  $('stat-time').textContent = formatTime(state.elapsed);
  $('stat-score').textContent = String(state.score);
  $('stat-score-sub').textContent = diff.scoreScale > 1 ? '+150 per find (Sharp)' : '+100 per find';
  const guessesLeft = Math.max(0, diff.guesses - state.mistakes);
  $('stat-guesses').textContent = '♥'.repeat(guessesLeft) + '♡'.repeat(diff.guesses - guessesLeft);
  $('stat-mistakes').textContent = state.mistakes === 0
    ? 'no mistakes yet'
    : `${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''} · ${guessesLeft} guess${guessesLeft === 1 ? '' : 'es'} left`;
  $('stat-hints').textContent = '✦'.repeat(state.hintsLeft) + '✧'.repeat(Math.max(0, diff.hints - state.hintsLeft));
  $('btn-hint').disabled = state.hintsLeft <= 0 || !state.running;
  $('btn-pause').textContent = state.paused ? '▶ Resume' : '⏸ Pause';
  $('btn-magnifier').setAttribute('aria-pressed', String(state.magnifier));
  $('btn-sound').setAttribute('aria-pressed', String(!state.muted));
  $('btn-sound').textContent = state.muted ? '🔇 Muted' : '🔊 Sound';
  const pips = $('pips');
  pips.replaceChildren(...sc.diffs.map((d) => {
    const pip = document.createElement('span');
    pip.className = state.found.has(d.id) ? 'pip found' : 'pip';
    return pip;
  }));
  $('progress-bar').style.width = `${(state.found.size / sc.diffs.length) * 100}%`;
}

// ------------------------------------------------------------------ confetti

const confettiCanvas = $('confetti');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
const CONFETTI_COLORS = ['#e4572e', '#f2a541', '#ffd23f', '#1b998b', '#6c4ab6', '#ff7bac'];

function burstConfetti(count = 160) {
  const w = confettiCanvas.width;
  confettiPieces = [];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * w,
      y: -20 - Math.random() * 400,
      vx: (Math.random() - 0.5) * 1.6,
      vy: 1.3 + Math.random() * 2.3,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.22,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      circle: Math.random() > 0.6,
    });
  }
}

function drawConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  if (!confettiPieces.length) return;
  let alive = false;
  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    if (p.y < confettiCanvas.height + 30) alive = true;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    if (p.circle) {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    } else {
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    confettiCtx.restore();
  }
  if (!alive) confettiPieces = [];
}

// ------------------------------------------------------------------- overlay

function buildSceneCards() {
  const holder = $('scene-cards');
  holder.replaceChildren(...SCENES.map((sc, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scene-card' + (i === selectedScene ? ' selected' : '');
    const thumb = document.createElement('canvas');
    thumb.width = 320;
    thumb.height = 240;
    const g = thumb.getContext('2d');
    g.scale(0.5, 0.5);
    sc.paint(g, new Set(), 12.5);
    const name = document.createElement('div');
    name.className = 'sc-name';
    name.textContent = `${i + 1}. ${sc.name}`;
    const meta = document.createElement('div');
    meta.className = 'sc-meta';
    meta.textContent = `${sc.diffs.length} differences`;
    if (state.completedScenes.has(i)) {
      const done = document.createElement('span');
      done.className = 'sc-done';
      done.textContent = ' · ✓ cleared';
      meta.appendChild(done);
    }
    card.append(thumb, name, meta);
    card.addEventListener('click', () => {
      selectedScene = i;
      playClick();
      buildSceneCards();
      $('overlay-primary').textContent = `▶ Play scene ${i + 1}`;
    });
    return card;
  }));
}

function showOverlay(mode) {
  overlayMode = mode;
  const overlay = $('overlay');
  const primary = $('overlay-primary');
  const secondary = $('overlay-secondary');
  $('scene-cards').hidden = mode !== 'title';
  $('difficulty-row').hidden = mode !== 'title';
  secondary.hidden = true;
  if (mode === 'title') {
    $('overlay-kicker').textContent = 'A storybook hunt in four scenes';
    $('overlay-title').textContent = 'Twin Tales';
    $('overlay-body').textContent = 'Two pictures that look the same — almost. Hunt down every planted difference: a missing apple, a lamp that went out, a cat that blinked. Mark them all before your guesses run out.';
    primary.textContent = `▶ Play scene ${selectedScene + 1}`;
    buildSceneCards();
  } else if (mode === 'win') {
    const last = state.sceneIndex === SCENES.length - 1;
    const stars = '★'.repeat(starCount()) + '☆'.repeat(3 - starCount());
    $('overlay-kicker').textContent = last ? 'All four scenes cleared' : `Scene ${state.sceneIndex + 1} cleared`;
    $('overlay-title').innerHTML = `${scene().name} — solved!<br><span class="stars">${stars}</span>`;
    $('overlay-body').innerHTML =
      `<span class="score-lines">All ${scene().diffs.length} differences found in ${formatTime(state.elapsed)}` +
      ` with ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}.<br>` +
      `Time bonus <strong>+${state.timeBonus}</strong> · Total score <strong>${state.score}</strong>` +
      `${last ? '<br>That was the last scene — the whole storybook is yours. Play again to beat your score!' : ''}</span>`;
    primary.textContent = last ? '↺ Play again from scene 1' : `▶ Next scene: ${SCENES[state.sceneIndex + 1].name}`;
    secondary.hidden = false;
    secondary.textContent = 'Replay this scene';
  } else if (mode === 'game-over') {
    $('overlay-kicker').textContent = 'Out of guesses';
    $('overlay-title').textContent = 'So close!';
    $('overlay-body').innerHTML =
      `<span class="score-lines">You found ${state.found.size} of ${scene().diffs.length} differences in ${scene().name}, ` +
      `but the guesses ran out. ${remainingCount()} still hide${remainingCount() === 1 ? 's' : ''} in the pictures.<br>` +
      `Score so far <strong>${state.score}</strong> — try again, the rings you earned taught you where to look.</span>`;
    primary.textContent = '↺ Try this scene again';
    secondary.hidden = false;
    secondary.textContent = 'Back to scenes';
  }
  overlay.hidden = false;
}

function hideOverlay() {
  $('overlay').hidden = true;
}

function onPrimary() {
  playClick();
  hideOverlay();
  if (overlayMode === 'title') {
    startScene(selectedScene, selectedScene === 0 ? false : true);
    setMessage(`Scene ${selectedScene + 1}: ${scene().name}. ${scene().blurb} Find all ${scene().diffs.length} differences!`);
  } else if (overlayMode === 'win') {
    if (state.sceneIndex === SCENES.length - 1) {
      state.completedScenes.clear();
      startScene(0, false);
      setMessage('A fresh run! Scene 1: Sunny Garden. Find all 8 differences!');
    } else {
      startScene(state.sceneIndex + 1);
      setMessage(`Scene ${state.sceneIndex + 1}: ${scene().name}. ${scene().blurb}`);
    }
  } else if (overlayMode === 'game-over') {
    restartScene();
    setMessage(`Scene ${state.sceneIndex + 1} again: ${scene().name}. Fresh guesses — you know the pictures now.`);
  }
  refreshHud();
}

function onSecondary() {
  playClick();
  if (overlayMode === 'win') {
    hideOverlay();
    restartScene();
    setMessage(`Replaying ${scene().name} — beat your own time!`);
  } else {
    showOverlay('title');
  }
  refreshHud();
}

// -------------------------------------------------------------------- events

state.onEvent = (kind, detail) => {
  if (kind === 'found') {
    const left = remainingCount();
    setMessage(
      left === 0 ? 'That was the last one!' : `${FIND_LINES[Math.floor(Math.random() * FIND_LINES.length)]} ${left} to go.`,
      'good',
    );
  } else if (kind === 'wrong') {
    const wrap = wraps[detail.panel];
    wrap.classList.remove('shake');
    void wrap.offsetWidth;
    wrap.classList.add('shake');
    if (!state.over) setMessage(WRONG_LINES[Math.floor(Math.random() * WRONG_LINES.length)], 'bad');
  } else if (kind === 'hint') {
    setMessage('A violet ring pulses around a hidden difference — look there!', '');
  } else if (kind === 'win') {
    burstConfetti();
    setTimeout(() => showOverlay('win'), 900);
    setMessage(`Scene complete! Every difference in ${scene().name} is ringed.`, 'good');
  } else if (kind === 'game-over') {
    setMessage('Out of guesses — the remaining differences stay hidden this time.', 'bad');
    setTimeout(() => showOverlay('game-over'), 700);
  } else if (kind === 'pause') {
    setMessage(detail ? 'Paused. The pictures wait patiently.' : 'Back to the hunt!');
  } else if (kind === 'cursor-panel') {
    setMessage(`Keyboard ring is on picture ${detail === 0 ? 'A' : 'B'}. Arrows move it, Enter marks.`);
  }
  refreshHud();
};

function wireControls() {
  $('btn-hint').addEventListener('click', () => { playClick(); useHint(); });
  $('btn-pause').addEventListener('click', () => { playClick(); setPaused(!state.paused); });
  $('btn-restart').addEventListener('click', () => {
    playClick();
    if (state.running || state.over) { restartScene(); hideOverlay(); setMessage(`Restarted ${scene().name}. Fresh guesses, same sneaky pictures.`); refreshHud(); }
  });
  $('btn-magnifier').addEventListener('click', () => { playClick(); toggleMagnifier(); });
  $('btn-sound').addEventListener('click', () => { toggleSound(); refreshHud(); });
  $('btn-menu').addEventListener('click', () => { playClick(); showOverlay('title'); });
  $('overlay-primary').addEventListener('click', onPrimary);
  $('overlay-secondary').addEventListener('click', onSecondary);
  $('diff-casual').addEventListener('click', () => {
    setDifficulty('casual');
    $('diff-casual').classList.add('selected');
    $('diff-sharp').classList.remove('selected');
    playClick();
    refreshHud();
  });
  $('diff-sharp').addEventListener('click', () => {
    setDifficulty('sharp');
    $('diff-sharp').classList.add('selected');
    $('diff-casual').classList.remove('selected');
    playClick();
    refreshHud();
  });
  window.addEventListener('keydown', (e) => {
    if (!$('overlay').hidden && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onPrimary();
      return;
    }
    handleKey(e);
  });
}

// ---------------------------------------------------------------------- boot

function frame(now) {
  frame.last ??= now;
  const dt = Math.min(0.05, (now - frame.last) / 1000);
  frame.last = now;
  tick(dt);
  renderPanels(canvases, now);
  drawConfetti();
  if (state.running && !state.paused) $('stat-time').textContent = formatTime(state.elapsed);
  requestAnimationFrame(frame);
}

bindPanelInput(canvases);
wireControls();
const staged = applyShotStaging();
if (staged === 'title') {
  showOverlay('title');
} else if (staged === 'win') {
  burstConfetti(120);
  showOverlay('win');
  setMessage('Scene complete! Every difference in Sunny Garden is ringed.', 'good');
} else if (staged === 'play') {
  hideOverlay();
  setMessage(`Scene ${state.sceneIndex + 1}: ${scene().name}. ${remainingCount()} differences still hide — keep hunting!`, 'good');
} else {
  showOverlay('title');
}
refreshHud();
requestAnimationFrame(frame);

// A small handle for the maker's own play-tests (diff coordinates etc.).
window.__twinTales = { state, SCENES };
