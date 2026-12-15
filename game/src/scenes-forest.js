// Scene 2 — Forest Campsite at dusk (8 differences).
// Pines, a glowing tent, campfire, owl, lantern, signpost and fireflies.
// The twin recolours the tent, removes the owl, shortens the log pile,
// snuffs the lantern, renames the signpost, repaints the backpack, adds a
// mushroom and dims one string of festoon lights.

import {
  INK, curveLine, disc, ellipseShape, fillRect, inkLine, polygon,
  roundedBox, seededScatter, signBoard, skyGradient, softShadow, starField,
} from './art-primitives.js';

export const FOREST_DIFFERENCES = [
  { x: 168, y: 292, r: 42, label: 'the tent changed from orange to teal' },
  { x: 452, y: 128, r: 28, label: 'the owl left its branch' },
  { x: 322, y: 364, r: 28, label: 'one log is missing from the pile' },
  { x: 262, y: 356, r: 26, label: 'the lantern went out' },
  { x: 66, y: 300, r: 32, label: 'the signpost now points to CAMP' },
  { x: 112, y: 378, r: 27, label: 'the backpack turned purple' },
  { x: 492, y: 388, r: 26, label: 'an extra mushroom sprouted' },
  { x: 330, y: 196, r: 34, label: 'a festoon bulb went dark' },
];

function drawPine(ctx, x, baseY, height, colour) {
  fillRect(ctx, x - 4, baseY - height * 0.16, 8, height * 0.16, '#5a3d26');
  for (let i = 0; i < 3; i++) {
    const w = height * (0.42 - i * 0.1);
    const y = baseY - height * (0.12 + i * 0.26);
    polygon(ctx, [[x - w / 2, y], [x + w / 2, y], [x, y - height * 0.42]], colour);
  }
}

function drawTent(ctx, isTwin) {
  softShadow(ctx, 168, 366, 104);
  const canvasColour = isTwin ? '#177e89' : '#e8813a';
  const shadeColour = isTwin ? '#12636c' : '#c9662a';
  polygon(ctx, [[70, 362], [168, 238], [266, 362]], canvasColour, 3);
  polygon(ctx, [[168, 238], [266, 362], [196, 362]], shadeColour);
  polygon(ctx, [[132, 362], [168, 282], [204, 362]], '#3a2c22', 2.6);
  polygon(ctx, [[168, 282], [204, 362], [168, 362]], '#ffd98a');
  inkLine(ctx, 168, 238, 168, 222, 3, INK);
  polygon(ctx, [[168, 222], [190, 228], [168, 234]], '#d64545', 1.8);
  inkLine(ctx, 84, 362, 56, 378, 2.2, '#d9c9a8');
  inkLine(ctx, 252, 362, 282, 378, 2.2, '#d9c9a8');
  disc(ctx, 56, 380, 3.5, INK);
  disc(ctx, 282, 380, 3.5, INK);
  // Sleeping mat rolled beside the door.
  roundedBox(ctx, 214, 348, 44, 15, 7, '#c65b8f', 2.2);
  inkLine(ctx, 226, 348, 226, 363, 2.4, INK);
  inkLine(ctx, 246, 348, 246, 363, 2.4, INK);
}

function drawCampfire(ctx) {
  softShadow(ctx, 392, 388, 62);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    ellipseShape(ctx, 392 + Math.cos(a) * 44, 386 - Math.sin(a) * 8, 11, 7, i % 2 ? '#8a93a6' : '#79839a');
  }
  inkLine(ctx, 360, 384, 420, 372, 9, '#7a4a2b');
  inkLine(ctx, 424, 384, 364, 370, 9, '#8a5a30');
  const flame = (x, y, w, h, colour) => {
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x - w * 0.7, y - h * 0.6, x, y - h);
    ctx.quadraticCurveTo(x + w * 0.8, y - h * 0.55, x + w, y);
    ctx.quadraticCurveTo(x, y + 7, x - w, y);
    ctx.fillStyle = colour;
    ctx.fill();
  };
  ctx.save();
  ctx.globalAlpha = 0.22;
  disc(ctx, 392, 352, 58, '#ffb35c');
  ctx.restore();
  flame(392, 380, 27, 66, '#e4572e');
  flame(390, 380, 18, 48, '#f28c28');
  flame(393, 380, 10, 30, '#ffd34d');
  seededScatter(99, 14, { x: 366, y: 286, w: 52, h: 44 }, (x, y, t) => {
    disc(ctx, x, y, 1.4 + t * 1.8, '#ffcf87');
  });
  // Marshmallow sticks resting on a log bench.
  roundedBox(ctx, 318, 392, 150, 17, 8, '#8a5a30', 2.4);
  disc(ctx, 326, 400, 8, '#d9b382', 2);
  disc(ctx, 460, 400, 8, '#d9b382', 2);
  inkLine(ctx, 352, 392, 378, 362, 2.6, '#5a3d26');
  roundedBox(ctx, 374, 350, 13, 13, 4, '#fdf6e9', 1.8);
  inkLine(ctx, 436, 392, 412, 364, 2.6, '#5a3d26');
  roundedBox(ctx, 402, 352, 13, 13, 4, '#f6c9d4', 1.8);
}

function drawOwl(ctx, x, y) {
  ellipseShape(ctx, x, y, 17, 22, '#8a5a30');
  ellipseShape(ctx, x, y + 8, 11, 13, '#e8d3ae');
  polygon(ctx, [[x - 15, y - 16], [x - 7, y - 26], [x - 3, y - 15]], '#8a5a30');
  polygon(ctx, [[x + 15, y - 16], [x + 7, y - 26], [x + 3, y - 15]], '#8a5a30');
  disc(ctx, x - 7, y - 8, 6.5, '#fdf6e9');
  disc(ctx, x + 7, y - 8, 6.5, '#fdf6e9');
  disc(ctx, x - 7, y - 8, 3, INK);
  disc(ctx, x + 7, y - 8, 3, INK);
  polygon(ctx, [[x - 3.5, y - 1], [x + 3.5, y - 1], [x, y + 5]], '#f2b134');
  inkLine(ctx, x - 6, y + 22, x - 6, y + 27, 3, '#f2b134');
  inkLine(ctx, x + 6, y + 22, x + 6, y + 27, 3, '#f2b134');
}

export function drawForestCampsite(ctx, isTwin) {
  skyGradient(ctx, '#2c2a55', '#7a5a7e', 300);
  starField(ctx, 1234, 70, { x: 6, y: 8, w: 548, h: 170 });
  disc(ctx, 496, 56, 24, '#f7e8b0', 2.4);
  disc(ctx, 486, 48, 5, '#e8d492');
  disc(ctx, 504, 64, 4, '#e8d492');
  disc(ctx, 494, 70, 3, '#e8d492');

  // Layered pine ridges.
  for (const [x, h] of [[30, 190], [86, 230], [150, 180], [226, 240], [300, 190], [372, 235], [446, 185], [516, 225]]) {
    drawPine(ctx, x, 300, h, '#2e4a52');
  }
  for (const [x, h] of [[58, 150], [196, 132], [338, 148], [478, 138], [540, 160]]) {
    drawPine(ctx, x, 330, h, '#23403a');
  }
  fillRect(ctx, 0, 318, 560, 102, '#2f5d43');
  ellipseShape(ctx, 280, 420, 340, 66, '#35684a');
  seededScatter(55, 42, { x: 8, y: 340, w: 544, h: 72 }, (x, y, t) => {
    inkLine(ctx, x, y, x - 3, y - 8 - t * 6, 2, '#47894f');
    inkLine(ctx, x + 4, y, x + 7, y - 7 - t * 5, 2, '#57a05e');
  });

  // Festoon lights strung between two pines; one bulb is dark in the twin.
  curveLine(ctx, [[238, 168], [330, 216], [424, 164]], 2.4, '#1d2438');
  const bulbColours = ['#ffd34d', '#f6c9d4', '#8fd0dd', '#ffb35c', '#b8e6a0', '#ffd34d', '#f6c9d4'];
  bulbColours.forEach((colour, i) => {
    const t = (i + 0.5) / bulbColours.length;
    const x = 238 + (424 - 238) * t;
    const y = 168 + (164 - 168) * t + Math.sin(t * Math.PI) * 30;
    inkLine(ctx, x, y, x, y + 8, 2, '#1d2438');
    const dark = isTwin && i === 3;
    if (!dark) {
      ctx.save(); ctx.globalAlpha = 0.25; disc(ctx, x, y + 15, 15, colour); ctx.restore();
    }
    disc(ctx, x, y + 15, 6.5, dark ? '#4a5468' : colour, 1.8);
  });

  // Owl branch, top right.
  curveLine(ctx, [[560, 118], [500, 132], [430, 142]], 9, '#4a3226');
  curveLine(ctx, [[500, 130], [486, 108], [466, 100]], 5, '#4a3226');
  for (const [lx, ly] of [[486, 104], [470, 112], [530, 118], [446, 134]]) {
    ellipseShape(ctx, lx, ly, 13, 6, '#2f5d43', -0.5);
  }
  if (!isTwin) drawOwl(ctx, 452, 114);

  drawTent(ctx, isTwin);
  drawCampfire(ctx);

  // Signpost at the path's start.
  inkLine(ctx, 52, 268, 52, 386, 8, '#7a4a2b');
  polygon(ctx, [[24, 282], [96, 282], [108, 294], [96, 306], [24, 306]], '#a06a38', 2.4);
  ctx.fillStyle = '#fdf6e9';
  ctx.font = '800 15px "Avenir Next","Segoe UI",system-ui,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(isTwin ? 'CAMP' : 'LAKE', 62, 295);
  polygon(ctx, [[88, 314], [20, 314], [10, 325], [20, 336], [88, 336]], '#8a5a30', 2.4);
  ctx.fillText('PINES', 52, 326);
  disc(ctx, 52, 264, 6, '#d64545', 2);

  // Backpack by the tent door.
  softShadow(ctx, 112, 404, 34);
  roundedBox(ctx, 90, 356, 44, 46, 13, isTwin ? '#7a4a9e' : '#d64545', 2.6);
  roundedBox(ctx, 100, 378, 24, 18, 6, isTwin ? '#5b3a7a' : '#b03535', 2.2);
  curveLine(ctx, [[100, 358], [112, 342], [124, 358]], 4.5, INK);
  inkLine(ctx, 90, 368, 134, 368, 3, '#fdf6e9');
  disc(ctx, 112, 387, 4, '#ffd34d', 1.6);

  // Lantern on a stump.
  roundedBox(ctx, 244, 378, 36, 30, 5, '#8a5a30', 2.4);
  ellipseShape(ctx, 262, 378, 18, 6, '#d9b382');
  curveLine(ctx, [[250, 342], [262, 328], [274, 342]], 3, INK);
  roundedBox(ctx, 248, 342, 28, 36, 6, isTwin ? '#5a6a86' : '#ffe27a', 2.6);
  inkLine(ctx, 262, 342, 262, 378, 2.4);
  fillRect(ctx, 246, 336, 32, 8, INK);
  if (!isTwin) {
    ctx.save(); ctx.globalAlpha = 0.2; disc(ctx, 262, 360, 34, '#ffe27a'); ctx.restore();
  }

  // Log pile: three logs, or two in the twin.
  const logAt = (x, y) => {
    roundedBox(ctx, x, y, 52, 17, 8, '#8a5a30', 2.4);
    disc(ctx, x + 8, y + 8.5, 6.5, '#d9b382', 1.8);
    disc(ctx, x + 8, y + 8.5, 2.6, '#b07a45');
  };
  logAt(300, 392);
  logAt(308, 374);
  if (!isTwin) logAt(296, 356);

  // Guitar leaning on the bench, enamel mugs, mushrooms, fireflies.
  ctx.save();
  ctx.translate(492, 372); ctx.rotate(0.32);
  ellipseShape(ctx, 0, 16, 19, 23, '#c98d54');
  ellipseShape(ctx, 0, -6, 14, 16, '#d9a05b');
  disc(ctx, 0, 4, 7, '#3a2c22');
  fillRect(ctx, -3.5, -52, 7, 38, '#7a4a2b');
  roundedBox(ctx, -6, -64, 12, 14, 3, '#5a3d26', 1.8);
  ctx.restore();
  roundedBox(ctx, 452, 396, 16, 14, 3, '#177e89', 2.2);
  curveLine(ctx, [[468, 399], [476, 403], [468, 407]], 2.6, INK);
  const mushroom = (x, y, s) => {
    fillRect(ctx, x - 4 * s, y - 10 * s, 8 * s, 11 * s, '#f2e4c8');
    ctx.beginPath(); ctx.arc(x, y - 9 * s, 12 * s, Math.PI, 0);
    ctx.fillStyle = '#d64545'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    disc(ctx, x - 5 * s, y - 15 * s, 2.2 * s, '#fdf6e9');
    disc(ctx, x + 4 * s, y - 18 * s, 1.8 * s, '#fdf6e9');
  };
  mushroom(520, 404, 1);
  mushroom(36, 410, 0.8);
  if (isTwin) mushroom(492, 392, 0.95);
  seededScatter(2024, 26, { x: 20, y: 240, w: 520, h: 130 }, (x, y, t) => {
    ctx.save(); ctx.globalAlpha = 0.35 + t * 0.5;
    disc(ctx, x, y, 2.2, '#ffe98a');
    ctx.restore();
  });
  signBoard(ctx, 452, 300, 84, 24, 'SITE 7', '#23403a', '#f7e8b0', 13);
  inkLine(ctx, 494, 324, 494, 352, 5, '#5a3d26');
}
