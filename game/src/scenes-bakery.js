// Scene 3 — The Corner Bakery (9 differences).
// Shelves of loaves, a glass counter, cake stand, menu board, wall clock,
// pendant lamps and a cat who owns the stool. The twin moves the clock,
// raises the rye price, eats a cherry, refills a jar, recolours a lampshade,
// removes a loaf, swaps the curtain, changes the window flower and flips
// the door sign to CLOSED.

import {
  INK, curveLine, disc, ellipseShape, fillRect, inkLine, littlePerson,
  polygon, pottedPlant, roundedBox, signBoard, softShadow,
} from './art-primitives.js';

export const BAKERY_DIFFERENCES = [
  { x: 486, y: 66, r: 30, label: 'the clock jumped from four to seven' },
  { x: 86, y: 104, r: 36, label: 'rye bread costs 5 now, not 3' },
  { x: 282, y: 214, r: 28, label: 'a cherry is missing from the cake' },
  { x: 158, y: 240, r: 27, label: 'the tall jar turned berry-red' },
  { x: 290, y: 58, r: 30, label: 'the middle lampshade turned green' },
  { x: 368, y: 116, r: 28, label: 'a loaf vanished from the top shelf' },
  { x: 456, y: 162, r: 32, label: 'the left window curtain changed colour' },
  { x: 488, y: 230, r: 26, label: 'the window flower changed colour' },
  { x: 60, y: 252, r: 30, label: 'the door sign flipped to CLOSED' },
];

function drawLoaf(ctx, x, y, w, crust) {
  ellipseShape(ctx, x, y, w / 2, w * 0.3, crust);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  for (const dx of [-0.22, 0, 0.22]) {
    inkLine(ctx, x + dx * w - 4, y - w * 0.16, x + dx * w + 4, y - w * 0.05, 2.2, '#f2d8a8');
  }
}

function drawCroissant(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  ellipseShape(ctx, 0, 0, 15, 8, '#d98e3a');
  ellipseShape(ctx, -13, 3, 8, 5.5, '#c97e2e', 0.5);
  ellipseShape(ctx, 13, 3, 8, 5.5, '#c97e2e', -0.5);
  inkLine(ctx, -6, -6, -5, 5, 2, '#a8641f');
  inkLine(ctx, 6, -6, 5, 5, 2, '#a8641f');
  ctx.restore();
}

function drawPendantLamp(ctx, x, shadeColour) {
  inkLine(ctx, x, 0, x, 34, 3, INK);
  polygon(ctx, [[x - 26, 62], [x + 26, 62], [x + 12, 34], [x - 12, 34]], shadeColour, 2.6);
  disc(ctx, x, 66, 7, '#ffe27a', 2);
  ctx.save(); ctx.globalAlpha = 0.13;
  polygon(ctx, [[x - 24, 64], [x + 24, 64], [x + 52, 150], [x - 52, 150]], '#ffe27a');
  ctx.restore();
}

function drawWallClock(ctx, isTwin) {
  disc(ctx, 486, 66, 30, '#fdf6e9', 3.5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    inkLine(ctx, 486 + Math.cos(a) * 23, 66 + Math.sin(a) * 23,
      486 + Math.cos(a) * 27, 66 + Math.sin(a) * 27, 2.4);
  }
  const hourAngle = ((isTwin ? 7 : 4) / 12) * Math.PI * 2 - Math.PI / 2;
  inkLine(ctx, 486, 66, 486 + Math.cos(hourAngle) * 15, 66 + Math.sin(hourAngle) * 15, 4.5);
  inkLine(ctx, 486, 66, 486, 46, 3.2);
  disc(ctx, 486, 66, 3.5, '#e4572e');
}

function drawBakeryCat(ctx, x, y) {
  ellipseShape(ctx, x, y, 24, 15, '#e8a04c');
  disc(ctx, x - 22, y - 12, 13, '#e8a04c', 2.2);
  polygon(ctx, [[x - 32, y - 20], [x - 30, y - 32], [x - 22, y - 23]], '#e8a04c', 2);
  polygon(ctx, [[x - 18, y - 23], [x - 12, y - 32], [x - 10, y - 20]], '#e8a04c', 2);
  curveLine(ctx, [[x + 22, y + 4], [x + 40, y - 4], [x + 38, y - 24]], 7, '#e8a04c');
  inkLine(ctx, x + 36, y - 14, x + 40, y - 12, 3, '#b06f28');
  for (const dx of [-4, 6, 16]) inkLine(ctx, x + dx, y - 13, x + dx, y - 4, 3, '#b06f28');
  disc(ctx, x - 26, y - 13, 2, INK);
  disc(ctx, x - 17, y - 13, 2, INK);
  polygon(ctx, [[x - 23, y - 8], [x - 19, y - 8], [x - 21, y - 5]], '#d64545');
  inkLine(ctx, x - 34, y - 7, x - 27, y - 6, 1.6);
  inkLine(ctx, x - 15, y - 6, x - 8, y - 7, 1.6);
}

export function drawCornerBakery(ctx, isTwin) {
  fillRect(ctx, 0, 0, 560, 330, '#f7e3c2');
  // Wallpaper dots and wainscot.
  for (let x = 18; x < 560; x += 36) {
    for (let y = 16; y < 320; y += 36) disc(ctx, x, y, 2.4, '#eed3a8');
  }
  fillRect(ctx, 0, 300, 560, 34, '#b07a45');
  inkLine(ctx, 0, 300, 560, 300, 3, '#8a5a30');
  // Chequered floor.
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 14; col++) {
      fillRect(ctx, col * 40 + (row % 2) * 20 - 20, 334 + row * 29, 40, 29,
        (col + row) % 2 ? '#e8dcc4' : '#a8502f');
    }
  }
  inkLine(ctx, 0, 334, 560, 334, 3, INK);

  drawPendantLamp(ctx, 196, '#e4572e');
  drawPendantLamp(ctx, 290, isTwin ? '#3d7a44' : '#e4572e');
  drawPendantLamp(ctx, 386, '#e4572e');
  drawWallClock(ctx, isTwin);

  // Menu board.
  roundedBox(ctx, 28, 44, 116, 122, 8, '#2e4a42', 3);
  ctx.fillStyle = '#f7e8b0';
  ctx.font = '800 15px "Avenir Next","Segoe UI",system-ui,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('TODAY', 86, 64);
  inkLine(ctx, 44, 76, 128, 76, 2, '#f7e8b0');
  ctx.font = '700 14px "Avenir Next","Segoe UI",system-ui,sans-serif';
  ctx.fillStyle = '#fdf6e9';
  ctx.fillText(isTwin ? 'RYE ..... 5' : 'RYE ..... 3', 86, 94);
  ctx.fillText('SOUR .... 6', 86, 116);
  ctx.fillText('BUN ..... 2', 86, 138);
  ctx.fillText('TART .... 4', 86, 160 - 6);

  // Bread shelves.
  for (const shelfY of [132, 196]) {
    fillRect(ctx, 168, shelfY, 252, 9, '#8a5a30');
    inkLine(ctx, 168, shelfY, 420, shelfY, 2.6, INK);
    inkLine(ctx, 182, shelfY + 9, 182, shelfY + 22, 4, '#5a3d26');
    inkLine(ctx, 406, shelfY + 9, 406, shelfY + 22, 4, '#5a3d26');
  }
  drawLoaf(ctx, 200, 118, 52, '#d98e3a');
  drawLoaf(ctx, 258, 116, 58, '#b06f28');
  drawLoaf(ctx, 316, 118, 50, '#e0a050');
  if (!isTwin) drawLoaf(ctx, 368, 116, 56, '#c97e2e');
  drawLoaf(ctx, 404, 120, 36, '#d98e3a');
  drawCroissant(ctx, 196, 182, 1);
  drawCroissant(ctx, 240, 184, 0.9);
  drawCroissant(ctx, 282, 182, 1.05);
  drawLoaf(ctx, 340, 182, 54, '#e0a050');
  // Pretzels hanging from hooks.
  for (const px of [386, 408]) {
    ctx.beginPath(); ctx.arc(px, 178, 11, 0, Math.PI * 2);
    ctx.lineWidth = 6; ctx.strokeStyle = '#a8641f'; ctx.stroke();
    inkLine(ctx, px - 8, 186, px + 8, 170, 5, '#a8641f');
    disc(ctx, px - 4, 170, 1.6, '#fdf6e9');
    disc(ctx, px + 5, 182, 1.6, '#fdf6e9');
  }
  // Jars of jam and flour standing on the counter's left end.
  const jar = (x, h, contents) => {
    roundedBox(ctx, x, 262 - h, 26, h, 6, 'rgba(223,242,245,0.85)', 2.2);
    roundedBox(ctx, x + 3, 262 - h + 12, 20, h - 15, 4, contents, 0);
    fillRect(ctx, x - 2, 256 - h, 30, 8, '#d64545');
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x - 2, 256 - h, 30, 8);
  };
  jar(146, 46, isTwin ? '#b03060' : '#f2b134');
  jar(180, 36, '#fdf6e9');
  jar(212, 42, '#7a4a9e');

  // Window with curtain, flower box and a glimpse of street.
  roundedBox(ctx, 440, 116, 96, 128, 8, '#bfe3dd', 3);
  inkLine(ctx, 488, 116, 488, 244, 4, '#8a5a30');
  inkLine(ctx, 440, 180, 536, 180, 4, '#8a5a30');
  disc(ctx, 464, 140, 13, '#ffd34d');
  ellipseShape(ctx, 512, 150, 20, 9, '#ffffff');
  polygon(ctx, [[440, 116], [472, 116], [462, 196], [440, 210]], isTwin ? '#177e89' : '#c65b8f', 2.4);
  polygon(ctx, [[536, 116], [504, 116], [514, 196], [536, 210]], '#c65b8f', 2.4);
  roundedBox(ctx, 446, 244, 84, 20, 5, '#a06a38', 2.4);
  for (const fx of [460, 488, 516]) {
    inkLine(ctx, fx, 246, fx, 232, 3, '#3d7a44');
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      disc(ctx, fx + Math.cos(a) * 6, 228 + Math.sin(a) * 6, 5,
        fx === 488 ? (isTwin ? '#f2b134' : '#e4572e') : '#f6c9d4', 1.4);
    }
    disc(ctx, fx, 228, 3.4, '#fdf6e9');
  }

  // Door with hanging sign, left.
  roundedBox(ctx, 22, 196, 78, 140, 8, '#7a4a2b', 3);
  roundedBox(ctx, 34, 208, 54, 62, 6, '#bfe3dd', 2.4);
  inkLine(ctx, 61, 208, 61, 270, 3, '#7a4a2b');
  disc(ctx, 90, 292, 5, '#f2b134', 2);
  inkLine(ctx, 42, 232, 52, 252, 3, '#5a3d26');
  inkLine(ctx, 80, 232, 70, 252, 3, '#5a3d26');
  signBoard(ctx, 30, 240, 62, 24, isTwin ? 'CLOSED' : 'OPEN', '#fdf6e9', isTwin ? '#d64545' : '#177e89', 13);

  // Glass counter with pastries.
  softShadow(ctx, 262, 402, 150);
  roundedBox(ctx, 128, 322, 268, 72, 8, '#8a5a30', 3);
  roundedBox(ctx, 136, 262, 252, 64, 8, 'rgba(191,227,221,0.55)', 3);
  inkLine(ctx, 136, 294, 388, 294, 2.4, 'rgba(34,48,74,0.5)');
  for (const px of [168, 214, 330, 366]) drawCroissant(ctx, px, 310, 0.95);
  for (const px of [160, 196, 340]) {
    polygon(ctx, [[px - 13, 288], [px + 13, 288], [px, 266]], '#f6c9d4', 2);
    disc(ctx, px, 264, 4.5, '#d64545');
  }
  // Cake stand on top of the counter.
  inkLine(ctx, 282, 262, 282, 246, 5, '#8fa8b8');
  ellipseShape(ctx, 282, 264, 30, 6, '#8fa8b8');
  roundedBox(ctx, 244, 216, 76, 30, 7, '#fdf6e9', 2.6);
  fillRect(ctx, 244, 216, 76, 11, '#f6c9d4');
  for (let i = 0; i < 6; i++) ellipseShape(ctx, 252 + i * 12, 229, 6, 5, '#f6c9d4');
  const cherryXs = isTwin ? [258, 306] : [258, 282, 306];
  for (const cx of cherryXs) {
    disc(ctx, cx, 210, 7, '#d64545', 1.8);
    curveLine(ctx, [[cx, 204], [cx + 4, 196], [cx + 9, 195]], 2, '#3d7a44');
  }
  // Till and a paper bag.
  roundedBox(ctx, 344, 226, 48, 36, 6, '#2e4a42', 2.6);
  roundedBox(ctx, 352, 214, 32, 16, 4, '#bfe3dd', 2.2);
  ctx.fillStyle = INK; ctx.font = '800 11px system-ui,sans-serif';
  ctx.textAlign = 'center'; ctx.fillText('4.50', 368, 223);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) disc(ctx, 354 + c * 10, 240 + r * 10, 3, '#fdf6e9');
  polygon(ctx, [[404, 262], [432, 262], [428, 228], [408, 228]], '#e8d3ae', 2.4);
  drawLoaf(ctx, 418, 226, 34, '#d98e3a');

  // Baker behind the counter, cat on a stool, plant by the door.
  littlePerson(ctx, 452, 392, 1.06, '#fdf6e9', '#2e4a42', '#c98a5e', '#2b2118');
  roundedBox(ctx, 434, 300, 36, 20, 9, '#ffffff', 2.4);
  ellipseShape(ctx, 452, 300, 24, 10, '#ffffff');
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(452, 300, 24, 10, 0, 0, Math.PI * 2); ctx.stroke();
  roundedBox(ctx, 124, 368, 44, 10, 4, '#a06a38', 2.4);
  inkLine(ctx, 132, 378, 128, 404, 5, '#7a4a2b');
  inkLine(ctx, 160, 378, 164, 404, 5, '#7a4a2b');
  drawBakeryCat(ctx, 148, 352);
  pottedPlant(ctx, 522, 404, 0.95);
  // Flour sacks.
  roundedBox(ctx, 492, 356, 40, 44, 10, '#e8dcc4', 2.4);
  signBoard(ctx, 498, 370, 28, 16, 'FLOUR', '#e8dcc4', '#8a5a30', 8);
}
