// sound.js — tiny synthesized WebAudio chimes. No audio files, no network:
// every sound is a few oscillator notes shaped by an envelope.

let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = audio();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

/** A bright two-note chime when a difference is found. */
export function playFind() {
  tone(880, 0, 0.16, 'sine', 0.18);
  tone(1318.5, 0.07, 0.22, 'sine', 0.16);
  tone(1760, 0.14, 0.18, 'triangle', 0.08);
}

/** A low, soft buzz for a wrong guess — firm but not punishing. */
export function playWrong() {
  tone(196, 0, 0.2, 'square', 0.07);
  tone(147, 0.02, 0.24, 'square', 0.06);
}

/** A sparkly arpeggio when a hint is spent. */
export function playHint() {
  tone(1046.5, 0, 0.12, 'triangle', 0.12);
  tone(1568, 0.06, 0.12, 'triangle', 0.12);
  tone(2093, 0.12, 0.2, 'triangle', 0.1);
}

/** The win fanfare: a little major-key climb. */
export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
  notes.forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.15));
  tone(261.63, 0, 0.8, 'sine', 0.07);
  tone(392, 0.22, 0.7, 'sine', 0.07);
}

export function playClick() {
  tone(660, 0, 0.07, 'triangle', 0.08);
}

export function playGameOver() {
  tone(392, 0, 0.25, 'triangle', 0.12);
  tone(329.63, 0.16, 0.25, 'triangle', 0.12);
  tone(261.63, 0.32, 0.4, 'triangle', 0.12);
}
