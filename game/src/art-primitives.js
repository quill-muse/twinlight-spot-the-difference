// Shared canvas drawing primitives for Twinlight's five hand-drawn scenes.
// Every scene is painted procedurally in a 560x420 picture space; these
// helpers give them one cohesive flat-illustration voice: bold ink outlines,
// warm fills, soft shadows, and small readable props.

export const PICTURE_WIDTH = 560;
export const PICTURE_HEIGHT = 420;
export const INK = '#22304a';

export function fillRect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function roundedBox(ctx, x, y, w, h, r, fill, strokeWidth = 2.5) {
  roundedRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

export function disc(ctx, x, y, r, fill, strokeWidth = 0) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

export function ellipseShape(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function polygon(ctx, points, fill, strokeWidth = 0) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = INK;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function inkLine(ctx, x1, y1, x2, y2, width = 2.5, colour = INK) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curveLine(ctx, points, width, colour) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i + 1 < points.length; i += 2) {
    ctx.quadraticCurveTo(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1]);
  }
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function skyGradient(ctx, topColour, bottomColour, height = PICTURE_HEIGHT) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, topColour);
  gradient.addColorStop(1, bottomColour);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, PICTURE_WIDTH, height);
}

export function softShadow(ctx, x, y, rx, ry = rx * 0.28) {
  ellipseShape(ctx, x, y, rx, ry, 'rgba(34,48,74,0.18)');
}

export function cloudPuff(ctx, x, y, scale, colour = '#ffffff') {
  ellipseShape(ctx, x, y, 34 * scale, 15 * scale, colour);
  ellipseShape(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 12 * scale, colour);
  ellipseShape(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, colour);
  ellipseShape(ctx, x + 2 * scale, y - 9 * scale, 22 * scale, 14 * scale, colour);
}

export function sunWithRays(ctx, x, y, r, colour = '#ffd34d') {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * (r + 7), y + Math.sin(angle) * (r + 7));
    ctx.lineTo(x + Math.cos(angle) * (r + 17), y + Math.sin(angle) * (r + 17));
    ctx.stroke();
  }
  disc(ctx, x, y, r, colour, 2.5);
}

export function crescentMoon(ctx, x, y, r, skyColour, colour = '#f7e8b0') {
  // Paint the moon, then bite a sky-coloured disc out of it. (Erasing with
  // destination-out would punch through the prerendered panel to blank.)
  disc(ctx, x, y, r, colour);
  disc(ctx, x + r * 0.5, y - r * 0.3, r * 0.8, skyColour);
}

// Deterministic pseudo-random stream so both twins share identical texture:
// the same seed always scatters the same stars, pebbles or sparkles.
export function seededScatter(seed, count, area, drawOne) {
  let state = seed >>> 0;
  const next = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const x = area.x + next() * area.w;
    const y = area.y + next() * area.h;
    drawOne(x, y, next(), i);
  }
}

export function starField(ctx, seed, count, area, colour = '#ffffff') {
  seededScatter(seed, count, area, (x, y, t) => {
    const r = 0.9 + t * 1.7;
    disc(ctx, x, y, r, colour);
    if (t > 0.86) {
      inkLine(ctx, x - r * 3, y, x + r * 3, y, 1.1, colour);
      inkLine(ctx, x, y - r * 3, x, y + r * 3, 1.1, colour);
    }
  });
}

export function signBoard(ctx, x, y, w, h, text, boardColour, textColour, fontSize = 15) {
  roundedBox(ctx, x, y, w, h, 5, boardColour, 2.5);
  ctx.fillStyle = textColour;
  ctx.font = `800 ${fontSize}px "Avenir Next","Segoe UI",system-ui,sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function stripedAwning(ctx, x, y, w, h, colourA, colourB, stripes = 7) {
  const stripeWidth = w / stripes;
  for (let i = 0; i < stripes; i++) {
    fillRect(ctx, x + i * stripeWidth, y, stripeWidth + 1, h, i % 2 ? colourB : colourA);
    ellipseShape(ctx, x + stripeWidth * (i + 0.5), y + h, stripeWidth / 2, 7, i % 2 ? colourB : colourA);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, w, h);
}

export function buntingString(ctx, x1, y1, x2, y2, sag, colours, flags = 9) {
  curveLine(ctx, [[x1, y1], [(x1 + x2) / 2, Math.max(y1, y2) + sag * 2], [x2, y2]], 2, INK);
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    polygon(ctx, [[x - 8, y], [x + 8, y], [x, y + 17]], colours[i % colours.length], 1.6);
  }
}

export function littlePerson(ctx, x, y, scale, shirt, trousers, skin = '#f2c49b', hair = '#4a3226') {
  // A simple cheerful figure: head, torso, arms, legs. Feet land at y.
  const s = scale;
  inkLine(ctx, x - 4 * s, y - 26 * s, x - 7 * s, y, 6 * s, trousers);
  inkLine(ctx, x + 4 * s, y - 26 * s, x + 8 * s, y, 6 * s, trousers);
  roundedBox(ctx, x - 10 * s, y - 52 * s, 20 * s, 30 * s, 7 * s, shirt, 2);
  inkLine(ctx, x - 10 * s, y - 46 * s, x - 18 * s, y - 28 * s, 5.5 * s, shirt);
  inkLine(ctx, x + 10 * s, y - 46 * s, x + 18 * s, y - 30 * s, 5.5 * s, shirt);
  disc(ctx, x - 18 * s, y - 27 * s, 3.6 * s, skin);
  disc(ctx, x + 18 * s, y - 29 * s, 3.6 * s, skin);
  disc(ctx, x, y - 62 * s, 11 * s, skin, 2);
  ctx.beginPath();
  ctx.arc(x, y - 65 * s, 11 * s, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fillStyle = hair;
  ctx.fill();
  disc(ctx, x - 4 * s, y - 61 * s, 1.4 * s, INK);
  disc(ctx, x + 4 * s, y - 61 * s, 1.4 * s, INK);
  ctx.beginPath();
  ctx.arc(x, y - 57 * s, 4.5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = INK;
  ctx.stroke();
}

export function crateOfFruit(ctx, x, y, w, fruitColour, count = 5) {
  for (let i = 0; i < count; i++) {
    const fx = x + 10 + (i % 3) * ((w - 20) / 2);
    const fy = y - 6 - Math.floor(i / 3) * 13;
    disc(ctx, fx, fy, 9, fruitColour, 1.8);
    inkLine(ctx, fx, fy - 8, fx + 3, fy - 13, 2, '#3d7a44');
  }
  polygon(ctx, [[x, y], [x + w, y], [x + w - 6, y + 26], [x + 6, y + 26]], '#b07a45', 2.5);
  inkLine(ctx, x + 3, y + 9, x + w - 3, y + 9, 2, '#8a5a30');
  inkLine(ctx, x + 5, y + 18, x + w - 5, y + 18, 2, '#8a5a30');
}

export function pottedPlant(ctx, x, y, scale = 1, potColour = '#c65b39') {
  polygon(ctx, [[x - 13 * scale, y - 22 * scale], [x + 13 * scale, y - 22 * scale],
    [x + 9 * scale, y], [x - 9 * scale, y]], potColour, 2.2);
  fillRect(ctx, x - 15 * scale, y - 28 * scale, 30 * scale, 8 * scale, potColour);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 15 * scale, y - 28 * scale, 30 * scale, 8 * scale);
  for (const lean of [-0.7, -0.3, 0, 0.35, 0.75]) {
    curveLine(ctx, [[x, y - 26 * scale],
      [x + lean * 22 * scale, y - 44 * scale],
      [x + lean * 30 * scale, y - 58 * scale]], 3.2, '#3d7a44');
    ellipseShape(ctx, x + lean * 30 * scale, y - 60 * scale, 8 * scale, 4.5 * scale,
      lean === 0 ? '#57a05e' : '#47894f', lean);
  }
}

export function pictureFrame(ctx) {
  ctx.strokeStyle = 'rgba(34,48,74,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, PICTURE_WIDTH - 2, PICTURE_HEIGHT - 2);
}
