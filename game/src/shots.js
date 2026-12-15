// shots.js — deterministic screenshot staging.
// `?shot=cover|title|harbor|win` puts the game into a fixed, photogenic
// state (frozen animation clock, preset finds) so the entry screenshots
// are real renders of exactly the game a player gets.

import { state, startScene } from './game.js';
import { SCENES } from './scenes.js';

export function applyShotStaging() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  state.frozenTime = 12.5;
  if (shot === 'title') {
    state.running = false;
    return 'title';
  }
  if (shot === 'cover') {
    startScene(0, false);
    const diffs = SCENES[0].diffs;
    for (const d of [diffs[3], diffs[0], diffs[4], diffs[6]]) {
      state.found.add(d.id);
      state.foundAt.set(d.id, performance.now() - 5000);
    }
    state.score = 375;
    state.elapsed = 47;
    state.mistakes = 1;
    state.hintsLeft = 2;
    return 'play';
  }
  if (shot === 'harbor') {
    startScene(2, false);
    const diffs = SCENES[2].diffs;
    for (const d of [diffs[3], diffs[5], diffs[8]]) {
      state.found.add(d.id);
      state.foundAt.set(d.id, performance.now() - 5000);
    }
    state.score = 875;
    state.elapsed = 83;
    state.mistakes = 0;
    state.hintsLeft = 3;
    state.completedScenes.add(0);
    state.completedScenes.add(1);
    return 'play';
  }
  if (shot === 'win') {
    startScene(0, false);
    for (const d of SCENES[0].diffs) {
      state.found.add(d.id);
      state.foundAt.set(d.id, performance.now() - 5000);
    }
    state.score = 1215;
    state.elapsed = 96;
    state.mistakes = 1;
    state.timeBonus = 408;
    state.won = true;
    state.over = true;
    state.running = false;
    state.completedScenes.add(0);
    return 'win';
  }
  return false;
}
