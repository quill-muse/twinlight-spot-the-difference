// Scene 1 — Seaside Market (gentle opener, 7 differences).
// A harbour promenade: lighthouse, sailboats, two market stalls, crates of
// fruit, an ice-cream cart, gulls and holidaymakers. The twin quietly
// recolours an awning, renames the fish sign, swaps a sail, loses a gull,
// changes the fruit, removes a sun hat and darkens the lighthouse lamp.

import {
  INK, cloudPuff, crateOfFruit, curveLine, disc, ellipseShape, fillRect,
  inkLine, littlePerson, polygon, roundedBox, seededScatter, signBoard,
  skyGradient, softShadow, stripedAwning, sunWithRays, buntingString,
} from './art-primitives.js';

export const SEASIDE_DIFFERENCES = [
  { x: 128, y: 252, r: 40, label: 'the striped awning changed colour' },
  { x: 128, y: 292, r: 34, label: 'the stall sign says CRAB, not FISH' },
  { x: 334, y: 202, r: 30, label: 'the middle sail turned yellow' },
  { x: 438, y: 74, r: 26, label: 'a seagull flew away' },
  { x: 62, y: 348, r: 30, label: 'the oranges became green apples' },
  { x: 318, y: 330, r: 27, label: 'the sun hat vanished' },
  { x: 492, y: 118, r: 27, label: 'the lighthouse lamp went dark' },
];

function drawSeagull(ctx, x, y, scale) {
  curveLine(ctx, [[x - 16 * scale, y], [x - 6 * scale, y - 8 * scale], [x, y]], 3, INK);
  curveLine(ctx, [[x, y], [x + 7 * scale, y - 8 * scale], [x + 17 * scale, y - 1 * scale]], 3, INK);
  ellipseShape(ctx, x, y + 2 * scale, 8 * scale, 4 * scale, '#ffffff');
  disc(ctx, x + 8 * scale, y, 3.4 * scale, '#ffffff');
  polygon(ctx, [[x + 11 * scale, y], [x + 17 * scale, y + 2 * scale], [x + 11 * scale, y + 3 * scale]], '#f2b134');
}

function drawSailboat(ctx, x, y, scale, sailColour) {
  polygon(ctx, [[x, y - 52 * scale], [x, y - 4 * scale], [x + 30 * scale, y - 4 * scale]], sailColour, 2.2);
  polygon(ctx, [[x - 4 * scale, y - 44 * scale], [x - 4 * scale, y - 4 * scale], [x - 24 * scale, y - 4 * scale]], '#ffffff', 2.2);
  inkLine(ctx, x, y - 56 * scale, x, y + 2 * scale, 3, '#7a4a2b');
  polygon(ctx, [[x, y - 56 * scale], [x + 13 * scale, y - 51 * scale], [x, y - 46 * scale]], '#e4572e', 1.6);
  polygon(ctx, [[x - 30 * scale, y], [x + 36 * scale, y], [x + 26 * scale, y + 13 * scale], [x - 20 * scale, y + 13 * scale]], '#a8502f', 2.4);
  inkLine(ctx, x - 24 * scale, y + 6 * scale, x + 30 * scale, y + 6 * scale, 2, '#7a3a20');
}

function drawLighthouse(ctx, isTwin) {
  softShadow(ctx, 494, 248, 42);
  polygon(ctx, [[462, 248], [526, 248], [514, 140], [474, 140]], '#fdf6e9', 2.6);
  polygon(ctx, [[469, 214], [519, 214], [516, 186], [472, 186]], '#d64545');
  polygon(ctx, [[474, 160], [514, 160], [514, 140], [474, 140]], '#d64545');
  roundedBox(ctx, 486, 222, 16, 26, 7, '#7a4a2b', 2);
  disc(ctx, 494, 200, 6, '#8fd0dd', 2);
  fillRect(ctx, 466, 132, 56, 9, INK);
  roundedBox(ctx, 476, 104, 36, 30, 4, isTwin ? '#5a6a86' : '#ffe27a', 2.6);
  inkLine(ctx, 488, 104, 488, 134, 2.4);
  inkLine(ctx, 500, 104, 500, 134, 2.4);
  polygon(ctx, [[470, 104], [518, 104], [494, 82]], '#d64545', 2.6);
  disc(ctx, 494, 78, 5, INK);
  if (!isTwin) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    polygon(ctx, [[476, 112], [380, 84], [380, 140], [476, 128]], '#ffe27a');
    ctx.restore();
  }
  // Rocks at the base.
  ellipseShape(ctx, 458, 250, 22, 10, '#8a93a6');
  ellipseShape(ctx, 530, 252, 24, 11, '#79839a');
  ellipseShape(ctx, 494, 256, 30, 9, '#98a1b5');
}

function drawMarketStall(ctx, x, awningA, signText, signColour) {
  softShadow(ctx, x + 62, 392, 76);
  inkLine(ctx, x + 8, 258, x + 8, 388, 6, '#7a4a2b');
  inkLine(ctx, x + 116, 258, x + 116, 388, 6, '#7a4a2b');
  stripedAwning(ctx, x - 6, 238, 136, 26, awningA, '#fdf6e9', 8);
  roundedBox(ctx, x, 330, 124, 58, 6, '#c98d54', 2.6);
  inkLine(ctx, x, 352, x + 124, 352, 2.4, '#a06a38');
  inkLine(ctx, x, 371, x + 124, 371, 2.4, '#a06a38');
  signBoard(ctx, x + 22, 280, 80, 26, signText, signColour, '#fdf6e9', 16);
  // Hanging lanterns under the awning.
  for (const lx of [x + 18, x + 62, x + 106]) {
    inkLine(ctx, lx, 264, lx, 274, 2);
    ellipseShape(ctx, lx, 282, 7, 9, '#ffd34d');
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(lx, 282, 7, 9, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

export function drawSeasideMarket(ctx, isTwin) {
  skyGradient(ctx, '#8fd0dd', '#e8f6ef', 250);
  sunWithRays(ctx, 66, 58, 26);
  cloudPuff(ctx, 196, 52, 1);
  cloudPuff(ctx, 372, 38, 0.8);
  cloudPuff(ctx, 512, 66, 0.7);
  drawSeagull(ctx, 268, 92, 0.9);
  drawSeagull(ctx, 352, 118, 0.7);
  if (!isTwin) drawSeagull(ctx, 438, 74, 1);
  drawSeagull(ctx, 150, 122, 0.65);

  // Distant headland, then the sea.
  polygon(ctx, [[0, 196], [120, 158], [238, 196]], '#7fb69e');
  polygon(ctx, [[330, 196], [440, 166], [560, 196]], '#8fc3a8');
  fillRect(ctx, 0, 196, 560, 62, '#2e8fa3');
  seededScatter(41, 46, { x: 6, y: 204, w: 548, h: 46 }, (x, y, t) => {
    curveLine(ctx, [[x, y], [x + 7, y - 3.5], [x + 15, y]], 2, t > 0.5 ? '#bfe9ef' : '#57b3c4');
  });
  drawSailboat(ctx, 120, 226, 0.72, '#ffffff');
  drawSailboat(ctx, 322, 232, 0.95, isTwin ? '#ffd34d' : '#ffffff');
  drawSailboat(ctx, 420, 222, 0.55, '#f6c9d4');
  drawLighthouse(ctx, isTwin);

  // Promenade.
  fillRect(ctx, 0, 258, 560, 162, '#f0d9ae');
  for (let i = 0; i < 8; i++) inkLine(ctx, i * 80 - 20, 420, i * 80 + 30, 258, 2, '#dfc491');
  inkLine(ctx, 0, 258, 560, 258, 3, '#c9a86a');
  seededScatter(7, 30, { x: 8, y: 392, w: 544, h: 22 }, (x, y, t) => {
    ellipseShape(ctx, x, y, 4 + t * 4, 2.4, t > 0.5 ? '#e4c48d' : '#f7e7c4');
  });

  buntingString(ctx, 196, 238, 356, 232, 20, ['#e4572e', '#f2b134', '#177e89', '#f6c9d4'], 8);

  // Fish stall (left) and flower stall (right of centre).
  drawMarketStall(ctx, 66, isTwin ? '#e4572e' : '#177e89', isTwin ? 'CRAB' : 'FISH', '#22304a');
  crateOfFruit(ctx, 30, 356, 64, isTwin ? '#8bc34a' : '#f28c28', 6);
  crateOfFruit(ctx, 108, 362, 58, '#d64545', 5);
  // Fish on ice in the stall.
  roundedBox(ctx, 78, 312, 100, 18, 5, '#dff2f5', 2.2);
  for (const fx of [96, 126, 156]) {
    ellipseShape(ctx, fx, 320, 13, 5.5, '#9fc6d8');
    polygon(ctx, [[fx + 12, 320], [fx + 20, 314], [fx + 20, 326]], '#7fb0c4');
    disc(ctx, fx - 7, 318, 1.8, INK);
  }
  drawMarketStall(ctx, 392, '#c65b8f', 'BLOOMS', '#5b3a6e');
  for (const [fx, colour] of [[410, '#e4572e'], [446, '#f2b134'], [482, '#c65b8f']]) {
    polygon(ctx, [[fx - 11, 330], [fx + 11, 330], [fx + 8, 306], [fx - 8, 306]], '#8fa8b8', 2.2);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.45;
      inkLine(ctx, fx, 308, fx + Math.cos(a) * 17, 308 + Math.sin(a) * 17, 2.4, '#3d7a44');
      disc(ctx, fx + Math.cos(a) * 20, 306 + Math.sin(a) * 20, 6, colour, 1.6);
      disc(ctx, fx + Math.cos(a) * 20, 306 + Math.sin(a) * 20, 2.2, '#fdf6e9');
    }
  }

  // Ice-cream cart between the stalls.
  softShadow(ctx, 276, 396, 52);
  roundedBox(ctx, 232, 330, 88, 44, 8, '#fdf6e9', 2.6);
  fillRect(ctx, 232, 330, 88, 12, '#f6c9d4');
  signBoard(ctx, 248, 352, 56, 18, 'ICES', '#177e89', '#ffffff', 12);
  disc(ctx, 250, 384, 11, INK); disc(ctx, 250, 384, 4.5, '#fdf6e9');
  disc(ctx, 304, 384, 11, INK); disc(ctx, 304, 384, 4.5, '#fdf6e9');
  inkLine(ctx, 276, 330, 276, 292, 4, '#7a4a2b');
  polygon(ctx, [[276, 258], [228, 296], [324, 296]], '#e4572e', 2.6);
  polygon(ctx, [[276, 258], [252, 296], [300, 296]], '#fdf6e9');
  // A giant cone on the cart.
  polygon(ctx, [[252, 330], [268, 330], [260, 352]], '#d9a05b', 2);
  disc(ctx, 260, 326, 10, '#f6c9d4', 2);
  disc(ctx, 260, 317, 3, '#d64545');

  // Holidaymakers; the middle one loses her sun hat in the twin.
  littlePerson(ctx, 214, 402, 0.92, '#f2b134', '#177e89', '#c98a5e', '#2b2118');
  littlePerson(ctx, 318, 398, 1.02, '#e4572e', '#fdf6e9', '#f2c49b', '#7a4a2b');
  if (!isTwin) {
    ellipseShape(ctx, 318, 333, 24, 6, '#ffd34d');
    ctx.beginPath(); ctx.arc(318, 333, 13, Math.PI, 0); ctx.fillStyle = '#ffd34d'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(318, 333, 24, 6, 0, 0, Math.PI * 2); ctx.stroke();
    fillRect(ctx, 305, 328, 26, 5, '#e4572e');
  }
  littlePerson(ctx, 356, 406, 0.78, '#177e89', '#d64545', '#8a5a3b', '#1d1712');
  // Beach bucket and spade near their feet.
  polygon(ctx, [[372, 392], [394, 392], [390, 412], [376, 412]], '#f2b134', 2.2);
  curveLine(ctx, [[374, 392], [383, 380], [392, 392]], 2.4, INK);
  inkLine(ctx, 402, 414, 414, 396, 4, '#177e89');
  ellipseShape(ctx, 416, 393, 6, 8, '#177e89', 0.6);

  // A cat asleep on a barrel, far right.
  roundedBox(ctx, 524, 366, 30, 40, 6, '#a06a38', 2.4);
  inkLine(ctx, 524, 378, 554, 378, 2.4, '#7a4a2b');
  inkLine(ctx, 524, 394, 554, 394, 2.4, '#7a4a2b');
  ellipseShape(ctx, 539, 360, 17, 9, '#e8e2d4');
  disc(ctx, 524, 356, 8, '#e8e2d4', 1.8);
  polygon(ctx, [[518, 351], [520, 343], [525, 349]], '#e8e2d4', 1.6);
  polygon(ctx, [[526, 349], [531, 343], [532, 351]], '#e8e2d4', 1.6);
  curveLine(ctx, [[554, 362], [564, 356], [560, 346]], 4, '#cbbfa5');
}
