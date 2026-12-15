// Twinlight entry point: prerenders each scene's two panels offscreen,
// runs the animation loop (timer, effects, markers), and turns mouse,
// touch and keyboard input into game-state calls. Clicking either panel
// counts — coordinates are always translated into 560x420 picture space.

import { PICTURE_HEIGHT, PICTURE_WIDTH, pictureFrame } from './art-primitives.js';
import { SCENES } from './scene-catalog.js';
import { TwinlightGame } from './game-state.js';
import { EffectLayer, drawFoundMarker } from './effects.js';
import {
  grabHudElements, hideOverlay, refreshHud, showFinishedOverlay, showPausedOverlay,
  showSceneCompleteOverlay, showTimeUpOverlay, showTitleOverlay, showToast,
} from './hud.js';
import {
  playFindChime, playHintSparkle, playSceneFanfare, playTick, playTimeUp,
  playWrongBuzz, unlockAudio,
} from './audio.js';

const RENDER_SCALE = 2; // canvases are 1120x840, picture space is 560x420

const hud = grabHudElements(document);
const game = new TwinlightGame();
const effects = new EffectLayer();
const panels = [
  { canvas: document.getElementById('panelA'), isTwin: false },
  { canvas: document.getElementById('panelB'), isTwin: true },
];
for (const panel of panels) panel.ctx = panel.canvas.getContext('2d');

let prerenderedSceneIndex = -1;
let prerenderedPanels = [];
const foundAtMs = new Map();
const reticle = { x: PICTURE_WIDTH / 2, y: PICTURE_HEIGHT / 2, visible: false };
let revealAll = false;

function prerenderScenePanels(sceneIndex) {
  const scene = SCENES[sceneIndex];
  prerenderedPanels = [false, true].map((isTwin) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = PICTURE_WIDTH * RENDER_SCALE;
    offscreen.height = PICTURE_HEIGHT * RENDER_SCALE;
    const ctx = offscreen.getContext('2d');
    ctx.scale(RENDER_SCALE, RENDER_SCALE);
    scene.draw(ctx, isTwin);
    pictureFrame(ctx);
    return offscreen;
  });
  prerenderedSceneIndex = sceneIndex;
}

function markerPopScale(index, nowMs) {
  const foundAt = foundAtMs.get(index);
  if (foundAt === undefined) return 1;
  const age = Math.max(0, (nowMs - foundAt) / 1000);
  if (age >= 0.45) return 1;
  // Overshoot pop: 0.4 -> 1.18 -> 1.
  return 0.4 + Math.sin(Math.min(age / 0.45, 1) * Math.PI * 0.72) * 0.78;
}

function drawPanel(panel, panelIndex, nowMs) {
  const { ctx } = panel;
  ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
  ctx.clearRect(0, 0, PICTURE_WIDTH, PICTURE_HEIGHT);
  ctx.drawImage(prerenderedPanels[panelIndex], 0, 0, PICTURE_WIDTH, PICTURE_HEIGHT);
  game.scene.differences.forEach((difference, index) => {
    if (game.found.has(index) || revealAll) {
      drawFoundMarker(ctx, difference.x, difference.y, difference.r, markerPopScale(index, nowMs));
    }
  });
  effects.draw(ctx, nowMs);
  if (reticle.visible && panelIndex === 0 && game.phase === 'playing') {
    ctx.save();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#22304a';
    ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#fdf6e9';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 20.5, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e4572e';
    ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (game.phase === 'paused') {
    ctx.fillStyle = 'rgba(34,48,74,0.45)';
    ctx.fillRect(0, 0, PICTURE_WIDTH, PICTURE_HEIGHT);
  }
}

function setMessage(text) {
  hud.message.textContent = text;
}

function announceSceneStart() {
  revealAll = false;
  foundAtMs.clear();
  effects.clear();
  prerenderScenePanels(game.sceneIndex);
  hideOverlay(hud);
  setMessage(`${game.scene.title}: find ${game.scene.differences.length} differences. ${game.scene.tagline}`);
  refreshHud(hud, game);
}

function handlePictureClick(x, y, panelElement) {
  unlockAudio();
  const result = game.registerClick(x, y);
  if (result.kind === 'found') {
    const difference = game.scene.differences[result.index];
    foundAtMs.set(result.index, performance.now());
    effects.celebrateFind(difference.x, difference.y, difference.r);
    playFindChime(game.streak);
    if (result.sceneComplete) {
      playSceneFanfare();
      showToast(hud, `Scene complete! +${result.timeBonus} time bonus`);
      setTimeout(() => {
        if (game.phase === 'finished') showFinishedOverlay(hud, game);
        else if (game.phase === 'scene-complete') showSceneCompleteOverlay(hud, game, result.timeBonus);
      }, 950);
    } else {
      showToast(hud, `Found it — ${difference.label}. +${result.points}`);
      setMessage(`${game.remainingCount} to go. ${game.streak >= 2 ? `Streak ×${game.streak} — keep it alive!` : 'Keep comparing…'}`);
    }
  } else if (result.kind === 'wrong') {
    effects.markWrongClick(x, y);
    playWrongBuzz();
    const wrap = panelElement.closest('.panelWrap');
    wrap.classList.remove('shaking');
    void wrap.offsetWidth; // restart the shake animation
    wrap.classList.add('shaking');
    showToast(hud, 'Not a difference — 5 seconds gone');
    setMessage('That spot matches. Wrong clicks cost 5 seconds.');
    if (game.phase === 'time-up') onTimeUp();
  } else if (result.kind === 'already') {
    showToast(hud, 'Already found that one');
  }
  refreshHud(hud, game);
}

function onTimeUp() {
  playTimeUp();
  revealAll = true;
  showTimeUpOverlay(hud, game);
  refreshHud(hud, game);
}

function useHint() {
  unlockAudio();
  const index = game.spendHint();
  if (index === -1) {
    if (game.phase === 'playing') showToast(hud, 'No hints left in this scene');
    return;
  }
  const difference = game.scene.differences[index];
  effects.showHintRegion(difference.x, difference.y, difference.r);
  playHintSparkle();
  showToast(hud, 'Hint: look inside the pulsing ring (−150)');
  refreshHud(hud, game);
}

function togglePause() {
  if (game.phase !== 'playing' && game.phase !== 'paused') return;
  game.togglePause();
  if (game.phase === 'paused') showPausedOverlay(hud, game);
  else hideOverlay(hud);
  refreshHud(hud, game);
}

function overlayButtonAction() {
  unlockAudio();
  if (game.phase === 'title' || game.phase === 'finished') {
    game.startRun();
    announceSceneStart();
  } else if (game.phase === 'scene-complete') {
    game.advanceToNextScene();
    announceSceneStart();
  } else if (game.phase === 'time-up') {
    game.restartScene();
    announceSceneStart();
  } else if (game.phase === 'paused') {
    togglePause();
  }
}

for (const panel of panels) {
  panel.canvas.addEventListener('pointerdown', (event) => {
    const rect = panel.canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * PICTURE_WIDTH;
    const y = ((event.clientY - rect.top) / rect.height) * PICTURE_HEIGHT;
    reticle.visible = false;
    handlePictureClick(x, y, panel.canvas);
  });
}

hud.hintBtn.addEventListener('click', useHint);
hud.pauseBtn.addEventListener('click', togglePause);
hud.restartBtn.addEventListener('click', () => {
  unlockAudio();
  game.restartScene();
  announceSceneStart();
  showToast(hud, 'Scene restarted');
});
hud.overlayBtn.addEventListener('click', overlayButtonAction);

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (key === 'r' && game.phase === 'playing') {
    game.restartScene();
    announceSceneStart();
    return;
  }
  if ((key === 'enter' || key === ' ') && game.phase !== 'playing') {
    event.preventDefault();
    overlayButtonAction();
    return;
  }
  const step = event.shiftKey ? 26 : 11;
  const moves = {
    arrowleft: [-step, 0], arrowright: [step, 0],
    arrowup: [0, -step], arrowdown: [0, step],
    a: [-step, 0], d: [step, 0], w: [0, -step], s: [0, step],
  };
  if (moves[key] && game.phase === 'playing') {
    event.preventDefault();
    reticle.visible = true;
    reticle.x = Math.max(8, Math.min(PICTURE_WIDTH - 8, reticle.x + moves[key][0]));
    reticle.y = Math.max(8, Math.min(PICTURE_HEIGHT - 8, reticle.y + moves[key][1]));
  } else if (key === 'enter' && game.phase === 'playing' && reticle.visible) {
    handlePictureClick(reticle.x, reticle.y, panels[0].canvas);
  }
});

// Deterministic staging for screenshots: ?shot=cover|forest|bakery|station|
// observatory|title|complete sets up a mid-hunt state (some differences
// already ringed, clock part-spent) so captures show the real game at play.
function stageScreenshotShot(shotName) {
  const stagings = {
    cover: { scene: 0, found: [0, 2, 4, 5], timeLeft: 97, score: 475, streak: 2 },
    forest: { scene: 1, found: [0, 1, 3, 5], timeLeft: 84, score: 1240, streak: 3 },
    bakery: { scene: 2, found: [0, 2, 4, 6, 8], timeLeft: 58, score: 2180, streak: 2 },
    station: { scene: 3, found: [0, 2, 4, 7], timeLeft: 58, score: 3050, streak: 4 },
    observatory: { scene: 4, found: [0, 3, 5, 7, 8], timeLeft: 112, score: 4125, streak: 3 },
  };
  if (shotName === 'title') {
    game.resetRun();
    prerenderScenePanels(0);
    showTitleOverlay(hud, game);
    refreshHud(hud, game);
    return true;
  }
  const staging = stagings[shotName];
  if (!staging) return false;
  game.startScene(staging.scene);
  for (const index of staging.found) {
    game.found.add(index);
    foundAtMs.set(index, performance.now() - 2000);
  }
  game.totalFound = staging.found.length;
  game.timeLeft = staging.timeLeft;
  game.score = staging.score;
  game.streak = staging.streak;
  prerenderScenePanels(game.sceneIndex);
  hideOverlay(hud);
  setMessage(`${game.scene.title}: ${game.remainingCount} differences still hiding.`);
  refreshHud(hud, game);
  return true;
}

const shotName = new URLSearchParams(window.location.search).get('shot');
if (!shotName || !stageScreenshotShot(shotName)) {
  prerenderScenePanels(0);
  showTitleOverlay(hud, game);
  refreshHud(hud, game);
}

// Small handle for automated play-testing in a headless browser.
window.__twinlight = { game, handlePictureClick, stageScreenshotShot };

let lastFrameMs = performance.now();
function animationLoop(nowMs) {
  const deltaSeconds = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (prerenderedSceneIndex !== game.sceneIndex) prerenderScenePanels(game.sceneIndex);
  const clockEvent = game.advanceTime(deltaSeconds);
  if (clockEvent === 'tick') playTick();
  if (clockEvent === 'time-up') onTimeUp();
  effects.update(deltaSeconds);
  panels.forEach((panel, index) => drawPanel(panel, index, nowMs));
  if (game.phase === 'playing') refreshHud(hud, game);
  requestAnimationFrame(animationLoop);
}
requestAnimationFrame(animationLoop);
