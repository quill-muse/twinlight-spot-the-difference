// The five Twinlight scenes in play order. Difficulty ramps by hiding more
// differences in busier pictures while the clock tightens: generous seaside
// colours first, small observatory details last.

import { SEASIDE_DIFFERENCES, drawSeasideMarket } from './scenes-seaside.js';
import { FOREST_DIFFERENCES, drawForestCampsite } from './scenes-forest.js';
import { BAKERY_DIFFERENCES, drawCornerBakery } from './scenes-bakery.js';
import { STATION_DIFFERENCES, drawNightStation } from './scenes-station.js';
import { OBSERVATORY_DIFFERENCES, drawHilltopObservatory } from './scenes-observatory.js';

export const SCENES = [
  {
    id: 'seaside',
    title: 'Seaside Market',
    tagline: 'Salt air, striped awnings and one dishonest sign.',
    seconds: 150,
    hints: 3,
    draw: drawSeasideMarket,
    differences: SEASIDE_DIFFERENCES,
  },
  {
    id: 'forest',
    title: 'Forest Campsite',
    tagline: 'Dusk, fireflies and an owl with somewhere to be.',
    seconds: 150,
    hints: 3,
    draw: drawForestCampsite,
    differences: FOREST_DIFFERENCES,
  },
  {
    id: 'bakery',
    title: 'The Corner Bakery',
    tagline: 'Warm bread, a proud cat and a clock that lies.',
    seconds: 165,
    hints: 3,
    draw: drawCornerBakery,
    differences: BAKERY_DIFFERENCES,
  },
  {
    id: 'station',
    title: 'Night Train Station',
    tagline: 'The 21:40 to somewhere — check the board twice.',
    seconds: 165,
    hints: 2,
    draw: drawNightStation,
    differences: STATION_DIFFERENCES,
  },
  {
    id: 'observatory',
    title: 'Hilltop Observatory',
    tagline: 'Ten quiet changes among the stars. Good luck.',
    seconds: 180,
    hints: 2,
    draw: drawHilltopObservatory,
    differences: OBSERVATORY_DIFFERENCES,
  },
];

export function totalDifferenceCount() {
  return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
}
