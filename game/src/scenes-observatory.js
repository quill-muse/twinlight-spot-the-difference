// Scene 5 — The Hilltop Observatory (10 differences, the finale).
// A domed observatory under the Milky Way: telescope, satellite dish,
// planets, a comet and a path of lamps. The twin removes Saturn's ring,
// drops a constellation star, repaints the telescope band, darkens a window,
// turns the dish, recolours the beacon, changes a scarf, snuffs a path
// lamp, erases the comet and re-dates the foundation plaque.

import {
  INK, curveLine, disc, ellipseShape, fillRect, inkLine, littlePerson,
  polygon, roundedBox, seededScatter, signBoard, skyGradient, softShadow, starField,
} from './art-primitives.js';

export const OBSERVATORY_DIFFERENCES = [
  { x: 92, y: 84, r: 32, label: 'Saturn lost its ring' },
  { x: 248, y: 84, r: 30, label: 'a constellation star went out' },
  { x: 262, y: 156, r: 32, label: 'the telescope band turned gold' },
  { x: 238, y: 300, r: 27, label: 'a lit window went dark' },
  { x: 470, y: 268, r: 34, label: 'the dish turned the other way' },
  { x: 168, y: 138, r: 26, label: 'the beacon changed from red to green' },
  { x: 404, y: 352, r: 27, label: 'the astronomer swapped her scarf' },
  { x: 120, y: 384, r: 27, label: 'a path lamp went out' },
  { x: 452, y: 62, r: 34, label: 'the comet vanished' },
  { x: 300, y: 348, r: 30, label: 'the plaque now reads EST. 1968' },
];

function drawRingedPlanet(ctx, isTwin) {
  if (!isTwin) {
    ctx.save();
    ctx.translate(92, 84); ctx.rotate(-0.32);
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 13, 0, 0, Math.PI * 2);
    ctx.lineWidth = 7; ctx.strokeStyle = '#e8c98a'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 54, 16, 0, 0, Math.PI * 2);
    ctx.lineWidth = 3; ctx.strokeStyle = '#c9a86a'; ctx.stroke();
    ctx.restore();
  }
  disc(ctx, 92, 84, 26, '#e8b06a', 2.4);
  ctx.save();
  ctx.beginPath(); ctx.arc(92, 84, 26, 0, Math.PI * 2); ctx.clip();
  fillRect(ctx, 66, 72, 52, 7, '#d98e3a');
  fillRect(ctx, 66, 88, 52, 6, '#f2d8a8');
  fillRect(ctx, 66, 100, 52, 5, '#d98e3a');
  ctx.restore();
  if (!isTwin) {
    ctx.save();
    ctx.translate(92, 84); ctx.rotate(-0.32);
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 13, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 7; ctx.strokeStyle = '#f2d8a8'; ctx.stroke();
    ctx.restore();
  }
  disc(ctx, 140, 52, 6, '#bfe3dd', 1.6);
}

function drawConstellation(ctx, isTwin) {
  const stars = [[196, 96], [220, 72], [248, 84], [266, 52], [292, 66]];
  ctx.strokeStyle = 'rgba(191,227,221,0.55)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  stars.forEach(([x, y], i) => {
    if (isTwin && i === 2) return;
    disc(ctx, x, y, 4, '#ffffff');
    inkLine(ctx, x - 9, y, x + 9, y, 1.6, '#bfe3dd');
    inkLine(ctx, x, y - 9, x, y + 9, 1.6, '#bfe3dd');
  });
}

function drawObservatoryDome(ctx, isTwin) {
  softShadow(ctx, 300, 372, 150);
  // Main building.
  roundedBox(ctx, 196, 252, 208, 118, 8, '#e8e2d4', 3);
  fillRect(ctx, 196, 252, 208, 14, '#cbbfa5');
  for (let i = 0; i < 6; i++) inkLine(ctx, 216 + i * 34, 266, 216 + i * 34, 370, 2, '#d8cdb4');
  // Windows: one darkens in the twin.
  [218, 262, 330].forEach((wx, i) => {
    const dark = isTwin && i === 0;
    roundedBox(ctx, wx, 284, 30, 40, 13, dark ? '#3a4470' : '#ffe9a8', 2.6);
    inkLine(ctx, wx + 15, 284, wx + 15, 324, 2.4, '#8a7a5c');
  });
  roundedBox(ctx, 368, 296, 28, 74, 12, '#5a3d26', 2.6);
  disc(ctx, 390, 336, 3.5, '#ffd34d');
  signBoard(ctx, 262, 336, 76, 22, isTwin ? 'EST. 1968' : 'EST. 1962', '#35445f', '#f7e8b0', 12);
  // Dome with its observing slit.
  ctx.beginPath();
  ctx.arc(300, 254, 104, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#b8c4d4';
  ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.arc(300, 254, 104, Math.PI, 0); ctx.closePath(); ctx.clip();
  for (const dx of [-72, -38, 38, 72]) {
    curveLine(ctx, [[300 + dx, 254], [300 + dx * 0.82, 196], [300 + dx * 0.4, 158]], 2.4, '#93a5bc');
  }
  ellipseShape(ctx, 252, 196, 44, 26, 'rgba(255,255,255,0.35)', -0.5);
  ctx.restore();
  polygon(ctx, [[282, 254], [282, 156], [300, 148], [318, 156], [318, 254]], '#141a2c', 2.6);
  // Telescope poking through the slit, band recoloured in the twin.
  ctx.save();
  ctx.translate(300, 216); ctx.rotate(-0.62);
  roundedBox(ctx, -13, -96, 26, 104, 9, '#e8e2d4', 2.8);
  fillRect(ctx, -13, -78, 26, 13, isTwin ? '#f2b134' : '#d64545');
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-13, -78, 26, 13);
  ellipseShape(ctx, 0, -96, 13, 5, '#8fd0dd');
  roundedBox(ctx, -8, 4, 16, 20, 4, '#35445f', 2.2);
  ctx.restore();
  disc(ctx, 300, 222, 13, '#35445f', 2.6);
  inkLine(ctx, 292, 232, 276, 254, 6, '#35445f');
  inkLine(ctx, 308, 232, 324, 254, 6, '#35445f');
  // Beacon mast on the annex roof.
  inkLine(ctx, 168, 252, 168, 152, 4, '#35445f');
  inkLine(ctx, 150, 176, 186, 176, 3, '#35445f');
  inkLine(ctx, 156, 200, 180, 200, 3, '#35445f');
  const beacon = isTwin ? '#57d977' : '#ff5a4e';
  ctx.save(); ctx.globalAlpha = 0.28; disc(ctx, 168, 142, 19, beacon); ctx.restore();
  disc(ctx, 168, 142, 7.5, beacon, 2.2);
  roundedBox(ctx, 128, 252, 72, 118, 8, '#ddd3bc', 3);
  roundedBox(ctx, 146, 282, 36, 44, 6, '#ffe9a8', 2.6);
  inkLine(ctx, 164, 282, 164, 326, 2.4, '#8a7a5c');
  inkLine(ctx, 146, 304, 182, 304, 2.4, '#8a7a5c');
  polygon(ctx, [[122, 254], [206, 254], [164, 228]], '#a8502f', 2.6);
}

function drawSatelliteDish(ctx, isTwin) {
  softShadow(ctx, 474, 372, 52);
  inkLine(ctx, 474, 368, 474, 306, 9, '#8fa8b8');
  inkLine(ctx, 474, 340, 448, 368, 6, '#8fa8b8');
  inkLine(ctx, 474, 340, 500, 368, 6, '#8fa8b8');
  ctx.save();
  ctx.translate(474, 282);
  ctx.rotate(isTwin ? 0.85 : -0.85);
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#e8e2d4'; ctx.fill();
  ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 36, 13, 0, 0, Math.PI * 2);
  ctx.lineWidth = 2; ctx.strokeStyle = '#b8c4d4'; ctx.stroke();
  inkLine(ctx, 0, 0, 0, -34, 4, '#35445f');
  disc(ctx, 0, -38, 6, '#d64545', 2);
  ctx.restore();
  disc(ctx, 474, 306, 9, '#35445f', 2.4);
}

export function drawHilltopObservatory(ctx, isTwin) {
  skyGradient(ctx, '#10142e', '#2c2a55', 330);
  starField(ctx, 4242, 110, { x: 6, y: 6, w: 548, h: 240 });
  // Milky Way band.
  ctx.save();
  ctx.translate(280, 110); ctx.rotate(-0.42);
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = 0.05 + i * 0.012;
    ellipseShape(ctx, 0, (i - 2) * 13, 330, 30 - i * 3, '#cfd8ff');
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  seededScatter(88, 90, { x: 40, y: 10, w: 480, h: 180 }, (x, y, t) => {
    if (Math.abs((y - 110) + (x - 280) * 0.45) < 46) disc(ctx, x, y, 0.8 + t * 1.3, '#e8ecff');
  });
  drawRingedPlanet(ctx, isTwin);
  drawConstellation(ctx, isTwin);
  // Comet with a streaming tail (gone in the twin).
  if (!isTwin) {
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.globalAlpha = 0.32 - i * 0.06;
      polygon(ctx, [[452, 62], [452 + 86, 26 + i * 7], [452 + 92, 40 + i * 7]], '#bfe3dd');
      ctx.restore();
    }
    disc(ctx, 452, 62, 10, '#eafcff', 2);
    disc(ctx, 452, 62, 5, '#8fd0dd');
  }
  disc(ctx, 526, 128, 15, '#f7e8b0', 2);
  disc(ctx, 520, 122, 3.4, '#e8d492');
  disc(ctx, 532, 134, 2.6, '#e8d492');

  // Hill and pines.
  ellipseShape(ctx, 280, 452, 380, 112, '#23403a');
  ellipseShape(ctx, 280, 446, 380, 104, '#2a4d42');
  for (const [x, h] of [[36, 96], [74, 72], [508, 88], [540, 66]]) {
    fillRect(ctx, x - 3, 368 - h * 0.14, 6, h * 0.14, '#3a2c22');
    for (let i = 0; i < 3; i++) {
      const w = h * (0.44 - i * 0.1);
      const y = 368 - h * (0.1 + i * 0.26);
      polygon(ctx, [[x - w / 2, y], [x + w / 2, y], [x, y - h * 0.42]], '#1d3830');
    }
  }

  drawObservatoryDome(ctx, isTwin);
  drawSatelliteDish(ctx, isTwin);

  // Winding path with lamps; one is snuffed in the twin.
  polygon(ctx, [[330, 420], [392, 420], [368, 372], [344, 372]], '#8a7a5c');
  seededScatter(17, 16, { x: 336, y: 378, w: 48, h: 38 }, (x, y, t) => {
    ellipseShape(ctx, x, y, 4 + t * 4, 2.4, '#a08a64');
  });
  const pathLamp = (x, y, lit) => {
    inkLine(ctx, x, y, x, y - 34, 4.5, '#2c3850');
    polygon(ctx, [[x - 10, y - 34], [x + 10, y - 34], [x, y - 46]], '#2c3850', 2);
    disc(ctx, x, y - 29, 6, lit ? '#ffe27a' : '#5a6a86', 2);
    if (lit) { ctx.save(); ctx.globalAlpha = 0.18; disc(ctx, x, y - 29, 20, '#ffe27a'); ctx.restore(); }
  };
  pathLamp(120, 412, !isTwin);
  pathLamp(322, 404, true);
  pathLamp(404, 392, true);

  // Astronomer with a chart, scarf recoloured in the twin.
  littlePerson(ctx, 404, 404, 1.0, '#31556e', '#22304a', '#f2c49b', '#7a4a2b');
  roundedBox(ctx, 388, 338, 32, 11, 5, isTwin ? '#f2b134' : '#d64545', 2.2);
  polygon(ctx, [[416, 346], [428, 346], [424, 372], [414, 368]], isTwin ? '#f2b134' : '#d64545', 2);
  ctx.save(); ctx.translate(382, 366); ctx.rotate(-0.14);
  roundedBox(ctx, -17, -12, 34, 24, 3, '#fdf6e9', 2.2);
  disc(ctx, -8, -4, 2.4, INK); disc(ctx, 2, 2, 2, INK); disc(ctx, 9, -6, 2.6, INK);
  inkLine(ctx, -8, -4, 2, 2, 1.4, '#8a93a6');
  inkLine(ctx, 2, 2, 9, -6, 1.4, '#8a93a6');
  ctx.restore();
  // Small tripod telescope beside her.
  inkLine(ctx, 448, 404, 458, 372, 4.5, '#35445f');
  inkLine(ctx, 472, 404, 462, 372, 4.5, '#35445f');
  ctx.save(); ctx.translate(460, 366); ctx.rotate(-0.7);
  roundedBox(ctx, -7, -34, 14, 42, 6, '#c65b8f', 2.4);
  ellipseShape(ctx, 0, -34, 7, 3.4, '#8fd0dd');
  ctx.restore();

  // Rocket weather-vane model and crates of charts.
  roundedBox(ctx, 52, 376, 44, 32, 5, '#8a5a30', 2.4);
  inkLine(ctx, 52, 392, 96, 392, 2.4, '#6e4525');
  ctx.save(); ctx.translate(74, 352); ctx.rotate(0.5);
  ellipseShape(ctx, 0, 0, 10, 24, '#e8e2d4');
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, 0, 10, 24, 0, 0, Math.PI * 2); ctx.stroke();
  polygon(ctx, [[-10, 12], [-20, 28], [-6, 24]], '#d64545', 2);
  polygon(ctx, [[10, 12], [20, 28], [6, 24]], '#d64545', 2);
  disc(ctx, 0, -8, 5, '#8fd0dd', 2);
  ctx.restore();
  signBoard(ctx, 196, 386, 96, 24, 'STAR LAB', '#22304a', '#bfe3dd', 13);
  inkLine(ctx, 216, 410, 216, 420, 5, '#5a3d26');
  inkLine(ctx, 272, 410, 272, 420, 5, '#5a3d26');
}
