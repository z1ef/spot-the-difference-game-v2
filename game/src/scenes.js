// scenes.js — the Twin Tales scene registry: order, names and painters.
// Difficulty rises scene by scene: 8, 9, 9 and 10 differences.

import { paintGarden, GARDEN_DIFFS } from './scene-garden.js';
import { paintCafe, CAFE_DIFFS } from './scene-cafe.js';
import { paintHarbor, HARBOR_DIFFS } from './scene-harbor.js';
import { paintLibrary, LIBRARY_DIFFS } from './scene-library.js';

export const SCENES = [
  {
    id: 'garden',
    name: 'Sunny Garden',
    blurb: 'A cottage, an apple tree and one very smug sun.',
    paint: paintGarden,
    diffs: GARDEN_DIFFS,
  },
  {
    id: 'cafe',
    name: 'Cat Café Window',
    blurb: 'Three cats, one cake stand, zero respect for your teacup.',
    paint: paintCafe,
    diffs: CAFE_DIFFS,
  },
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    blurb: 'Lighthouse light, low sun and gulls heading home.',
    paint: paintHarbor,
    diffs: HARBOR_DIFFS,
  },
  {
    id: 'library',
    name: 'Cozy Library',
    blurb: 'Firelight, a sleeping cat and ten quiet little changes.',
    paint: paintLibrary,
    diffs: LIBRARY_DIFFS,
  },
];

export const DIFFICULTIES = {
  casual: { label: 'Casual', guesses: 5, hints: 3, hitScale: 1.3, scoreScale: 1 },
  sharp: { label: 'Sharp', guesses: 3, hints: 2, hitScale: 0.85, scoreScale: 1.5 },
};
