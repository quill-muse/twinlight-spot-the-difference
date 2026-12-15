// Scene 4 — Night Train Station (9 differences).
// A lamplit platform, a waiting train, departure board, clock tower,
// pigeons and luggage. The twin changes the destination, darkens a train
// window, flips the signal, loses a pigeon, repaints a suitcase, swaps the
// poster, moves the tower clock, removes the newspaper and snuffs a lamp.

import {
  INK, curveLine, disc, ellipseShape, fillRect, inkLine, littlePerson,
  polygon, roundedBox, seededScatter, signBoard, skyGradient, softShadow, starField,
} from './art-primitives.js';

export const STATION_DIFFERENCES = [
  { x: 150, y: 178, r: 44, label: 'the board now reads SOUTH, not NORTH' },
  { x: 420, y: 196, r: 28, label: 'one train window went dark' },
  { x: 528, y: 150, r: 26, label: 'the signal turned from green to red' },
  { x: 96, y: 372, r: 26, label: 'a pigeon wandered off' },
  { x: 238, y: 366, r: 28, label: 'the suitcase turned green' },
  { x: 52, y: 254, r: 32, label: 'the poster swapped its moon for a sun' },
  { x: 330, y: 66, r: 30, label: 'the tower clock jumped an hour' },
  { x: 352, y: 330, r: 28, label: 'the newspaper left the bench' },
  { x: 268, y: 182, r: 28, label: 'a platform lamp went out' },
];

function drawPlatformLamp(ctx, x, isLit) {
  inkLine(ctx, x, 322, x, 196, 6, '#2c3850');
  curveLine(ctx, [[x, 196], [x, 178], [x + 16, 172]], 5, '#2c3850');
  polygon(ctx, [[x + 2, 188], [x + 30, 188], [x + 23, 170], [x + 9, 170]], '#2c3850', 2.2);
  disc(ctx, x + 16, 192, 7, isLit ? '#ffe27a' : '#5a6a86', 2);
  if (isLit) {
    ctx.save(); ctx.globalAlpha = 0.16;
    polygon(ctx, [[x + 4, 196], [x + 28, 196], [x + 58, 322], [x - 26, 322]], '#ffe27a');
    ctx.restore();
  }
  roundedBox(ctx, x - 10, 318, 20, 10, 3, '#2c3850', 2);
}

function drawTrain(ctx, isTwin) {
  softShadow(ctx, 420, 330, 150);
  // Locomotive body with a rounded nose.
  roundedBox(ctx, 286, 158, 262, 128, 26, '#31556e', 3);
  fillRect(ctx, 286, 238, 262, 20, '#e4572e');
  fillRect(ctx, 286, 158, 262, 16, '#22304a');
  roundedBox(ctx, 500, 176, 40, 52, 10, '#bfe3dd', 2.6);
  inkLine(ctx, 520, 176, 520, 228, 3, '#31556e');
  // Passenger windows; the third is dark in the twin.
  [306, 352, 398, 444].forEach((wx, i) => {
    const dark = isTwin && i === 2;
    roundedBox(ctx, wx, 182, 34, 42, 8, dark ? '#22304a' : '#ffe9a8', 2.6);
    if (!dark) {
      disc(ctx, wx + 17, 206, 8, '#c98a5e');
      ellipseShape(ctx, wx + 17, 224, 11, 7, i % 2 ? '#c65b8f' : '#177e89');
    }
  });
  // Door, vents, headlamp, wheels.
  roundedBox(ctx, 470, 182, 24, 96, 6, '#27455c', 2.4);
  disc(ctx, 488, 232, 3.5, '#ffd34d');
  for (let i = 0; i < 4; i++) inkLine(ctx, 300, 266 + i * 5, 340, 266 + i * 5, 2.6, '#22304a');
  disc(ctx, 540, 262, 10, '#ffe27a', 2.6);
  ctx.save(); ctx.globalAlpha = 0.18;
  polygon(ctx, [[548, 254], [560, 240], [560, 292], [548, 272]], '#ffe27a');
  ctx.restore();
  for (const wx of [322, 386, 470, 522]) {
    disc(ctx, wx, 302, 17, '#1d2438', 2.6);
    disc(ctx, wx, 302, 6, '#8fa8b8');
  }
  signBoard(ctx, 352, 140, 120, 24, 'NIGHT LINE', '#22304a', '#ffd34d', 14);
}

function drawPigeon(ctx, x, y, flip) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(flip, 1);
  ellipseShape(ctx, 0, 0, 15, 10, '#9aa7bd');
  ellipseShape(ctx, -13, -2, 9, 6, '#7d8aa3', 0.5);
  disc(ctx, 13, -9, 7, '#8fa0b8', 1.8);
  ellipseShape(ctx, 9, -3, 6, 5, '#57a08a');
  polygon(ctx, [[19, -10], [27, -7], [19, -5]], '#f2b134');
  disc(ctx, 15, -11, 1.8, INK);
  inkLine(ctx, -3, 9, -3, 16, 2.6, '#d64545');
  inkLine(ctx, 5, 9, 5, 16, 2.6, '#d64545');
  ctx.restore();
}

export function drawNightStation(ctx, isTwin) {
  skyGradient(ctx, '#1d2440', '#3a4470', 300);
  starField(ctx, 777, 60, { x: 6, y: 6, w: 548, h: 140 });
  disc(ctx, 56, 46, 20, '#f7e8b0', 2.2);
  disc(ctx, 48, 40, 4, '#e8d492');
  disc(ctx, 62, 54, 3.2, '#e8d492');

  // Station building silhouette and clock tower.
  fillRect(ctx, 0, 120, 300, 210, '#2c3850');
  polygon(ctx, [[-6, 122], [150, 84], [306, 122]], '#22304a', 2.6);
  for (const wx of [36, 96, 196, 248]) {
    roundedBox(ctx, wx, 150, 34, 52, 14, '#ffe9a8', 2.4);
    inkLine(ctx, wx + 17, 150, wx + 17, 202, 2.6, '#2c3850');
  }
  roundedBox(ctx, 306, 30, 52, 300, 6, '#35445f', 2.6);
  polygon(ctx, [[300, 34], [364, 34], [332, 2]], '#22304a', 2.6);
  disc(ctx, 332, 66, 21, '#fdf6e9', 3);
  const hourAngle = ((isTwin ? 10 : 9) / 12) * Math.PI * 2 - Math.PI / 2;
  inkLine(ctx, 332, 66, 332 + Math.cos(hourAngle) * 11, 66 + Math.sin(hourAngle) * 11, 4);
  inkLine(ctx, 332, 66, 332, 51, 3);
  disc(ctx, 332, 66, 2.8, '#e4572e');
  roundedBox(ctx, 318, 108, 28, 44, 12, '#ffe9a8', 2.4);
  roundedBox(ctx, 318, 176, 28, 44, 12, '#5a6a86', 2.4);

  // Departure board hanging from the canopy.
  inkLine(ctx, 92, 118, 92, 140, 4, INK);
  inkLine(ctx, 208, 118, 208, 140, 4, INK);
  roundedBox(ctx, 62, 140, 176, 66, 8, '#141a2c', 3);
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd34d';
  ctx.font = '800 13px "Courier New",monospace';
  ctx.fillText('DEPARTURES', 76, 156);
  ctx.fillStyle = '#b8e6a0';
  ctx.font = '800 17px "Courier New",monospace';
  ctx.fillText(isTwin ? 'SOUTH  21:40' : 'NORTH  21:40', 76, 178);
  ctx.fillStyle = '#8fd0dd';
  ctx.font = '700 14px "Courier New",monospace';
  ctx.fillText('COAST  22:05', 76, 196);

  // Poster on the wall: moonlit hills, or a sun in the twin.
  roundedBox(ctx, 24, 224, 56, 76, 4, '#fdf6e9', 2.6);
  fillRect(ctx, 29, 229, 46, 48, isTwin ? '#8fd0dd' : '#2c2a55');
  if (isTwin) {
    disc(ctx, 62, 242, 9, '#ffd34d');
  } else {
    disc(ctx, 62, 242, 8, '#f7e8b0');
    disc(ctx, 66, 239, 6.5, '#2c2a55');
    disc(ctx, 38, 238, 1.6, '#ffffff');
    disc(ctx, 46, 250, 1.3, '#ffffff');
  }
  polygon(ctx, [[29, 277], [48, 258], [62, 270], [75, 260], [75, 277]], '#3d7a44');
  ctx.fillStyle = INK; ctx.textAlign = 'center';
  ctx.font = '800 10px "Avenir Next","Segoe UI",system-ui,sans-serif';
  ctx.fillText('VISIT THE', 52, 288);
  ctx.fillText('HIGHLANDS', 52, 298 - 2);

  // Platform, tracks and sleepers.
  fillRect(ctx, 0, 330, 560, 90, '#6a7086');
  fillRect(ctx, 0, 330, 560, 12, '#f2b134');
  for (let x = 8; x < 560; x += 34) fillRect(ctx, x, 334, 18, 5, '#22304a');
  fillRect(ctx, 280, 306, 280, 26, '#4a4f63');
  for (let x = 288; x < 556; x += 26) fillRect(ctx, x, 312, 16, 14, '#3a3f52');
  inkLine(ctx, 280, 314, 560, 314, 4, '#b8c4d4');
  seededScatter(31, 36, { x: 8, y: 352, w: 544, h: 60 }, (x, y, t) => {
    ellipseShape(ctx, x, y, 3 + t * 5, 2, 'rgba(34,48,74,0.18)');
  });

  drawTrain(ctx, isTwin);

  // Signal gantry at the far end.
  inkLine(ctx, 528, 330, 528, 120, 7, '#2c3850');
  roundedBox(ctx, 514, 118, 28, 64, 8, '#141a2c', 2.6);
  disc(ctx, 528, 136, 9, isTwin ? '#ff5a4e' : '#3a2c2c', 2.2);
  disc(ctx, 528, 164, 9, isTwin ? '#2c3a2c' : '#57d977', 2.2);
  if (!isTwin) { ctx.save(); ctx.globalAlpha = 0.25; disc(ctx, 528, 164, 20, '#57d977'); ctx.restore(); }
  if (isTwin) { ctx.save(); ctx.globalAlpha = 0.25; disc(ctx, 528, 136, 20, '#ff5a4e'); ctx.restore(); }

  drawPlatformLamp(ctx, 252, !isTwin);
  drawPlatformLamp(ctx, 108, true);

  // Bench with (or without) a newspaper, and a waiting traveller.
  softShadow(ctx, 352, 366, 66);
  for (const bx of [302, 402]) inkLine(ctx, bx, 336, bx, 362, 6, '#2c3850');
  roundedBox(ctx, 292, 326, 120, 10, 4, '#a06a38', 2.4);
  roundedBox(ctx, 292, 298, 120, 9, 4, '#a06a38', 2.4);
  inkLine(ctx, 300, 326, 300, 302, 5, '#7a4a2b');
  inkLine(ctx, 404, 326, 404, 302, 5, '#7a4a2b');
  if (!isTwin) {
    ctx.save(); ctx.translate(352, 322); ctx.rotate(-0.06);
    roundedBox(ctx, -24, -8, 48, 16, 2, '#fdf6e9', 2);
    inkLine(ctx, 0, -8, 0, 8, 2, '#b8c4d4');
    for (let i = 0; i < 3; i++) {
      inkLine(ctx, -20, -3 + i * 5, -4, -3 + i * 5, 1.8, '#8a93a6');
      inkLine(ctx, 4, -3 + i * 5, 20, -3 + i * 5, 1.8, '#8a93a6');
    }
    ctx.restore();
  }
  littlePerson(ctx, 262, 398, 1.04, '#c65b8f', '#22304a', '#f2c49b', '#4a3226');
  ellipseShape(ctx, 262, 329, 17, 5, '#22304a');
  roundedBox(ctx, 250, 314, 24, 16, 6, '#22304a', 2);
  fillRect(ctx, 250, 324, 24, 5, '#c65b8f');

  // Suitcases and a hatbox.
  softShadow(ctx, 222, 404, 56);
  roundedBox(ctx, 196, 348, 62, 48, 9, isTwin ? '#3d7a44' : '#c65b39', 2.8);
  inkLine(ctx, 196, 372, 258, 372, 3, 'rgba(34,48,74,0.45)');
  curveLine(ctx, [[214, 348], [227, 334], [240, 348]], 5, INK);
  roundedBox(ctx, 206, 358, 20, 13, 3, '#fdf6e9', 1.8);
  ctx.fillStyle = '#d64545'; ctx.font = '800 8px system-ui,sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('PARIS', 216, 365);
  disc(ctx, 246, 386, 7, '#ffd34d', 1.8);
  roundedBox(ctx, 150, 368, 42, 30, 7, '#31556e', 2.6);
  curveLine(ctx, [[162, 368], [171, 357], [180, 368]], 4, INK);
  ellipseShape(ctx, 286, 392, 24, 10, '#f6c9d4');
  roundedBox(ctx, 264, 372, 44, 22, 8, '#f6c9d4', 2.4);
  inkLine(ctx, 264, 383, 308, 383, 3, '#c65b8f');

  // Pigeons pecking at crumbs; one is gone in the twin.
  seededScatter(64, 12, { x: 60, y: 392, w: 90, h: 14 }, (x, y) => disc(ctx, x, y, 1.8, '#f2d8a8'));
  if (!isTwin) drawPigeon(ctx, 96, 378, 1);
  drawPigeon(ctx, 138, 390, -1);
  drawPigeon(ctx, 66, 398, 1);

  // Conductor with a lantern by the train door.
  littlePerson(ctx, 452, 404, 0.98, '#22304a', '#2c3850', '#8a5a3b', '#1d1712');
  roundedBox(ctx, 438, 336, 28, 12, 5, '#22304a', 2);
  fillRect(ctx, 438, 344, 28, 4, '#ffd34d');
  disc(ctx, 474, 366, 9, '#ffe27a', 2.2);
  ctx.save(); ctx.globalAlpha = 0.2; disc(ctx, 474, 366, 22, '#ffe27a'); ctx.restore();
  signBoard(ctx, 108, 238, 92, 24, 'PLATFORM 2', '#22304a', '#fdf6e9', 12);
}
