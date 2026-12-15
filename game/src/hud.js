// DOM heads-up display: the big found/left counter, progress pips, the
// shrinking timer bar that warms from teal to red, score and streak,
// plus toast and overlay cards. Kept separate from canvas painting.

import { SCENES, totalDifferenceCount } from './scene-catalog.js';

export function grabHudElements(documentRef) {
  const byId = (id) => documentRef.getElementById(id);
  return {
    sceneLabel: byId('sceneLabel'),
    foundCount: byId('foundCount'),
    leftCount: byId('leftCount'),
    pips: byId('pips'),
    timerText: byId('timerText'),
    timerBar: byId('timerBar'),
    scoreText: byId('scoreText'),
    streakText: byId('streakText'),
    hintBtn: byId('hintBtn'),
    hintCount: byId('hintCount'),
    pauseBtn: byId('pauseBtn'),
    restartBtn: byId('restartBtn'),
    message: byId('message'),
    toast: byId('toast'),
    overlay: byId('overlay'),
    overlayEyebrow: byId('overlayEyebrow'),
    overlayTitle: byId('overlayTitle'),
    overlayBody: byId('overlayBody'),
    overlayBtn: byId('overlayBtn'),
    sceneChips: byId('sceneChips'),
  };
}

export function refreshHud(hud, game) {
  const scene = game.scene;
  hud.sceneLabel.textContent = `${scene.title} · Scene ${game.sceneIndex + 1} of ${SCENES.length}`;
  hud.foundCount.textContent = `${game.foundCount} / ${scene.differences.length} found`;
  hud.leftCount.textContent = game.remainingCount === 1
    ? '1 difference left'
    : `${game.remainingCount} differences left`;
  if (hud.pips.childElementCount !== scene.differences.length) {
    hud.pips.replaceChildren(...scene.differences.map(() => document.createElement('i')));
  }
  [...hud.pips.children].forEach((pip, index) => {
    pip.className = game.found.has(index) ? 'on' : '';
  });
  hud.timerText.textContent = game.formatTimeLeft();
  const fraction = Math.max(0, Math.min(1, game.timeLeft / scene.seconds));
  hud.timerBar.style.width = `${fraction * 100}%`;
  hud.timerBar.className = fraction < 0.16 ? 'danger' : fraction < 0.38 ? 'warn' : '';
  hud.timerBar.id = 'timerBar';
  hud.scoreText.textContent = `Score ${game.score.toLocaleString('en-US')}`;
  hud.streakText.textContent = game.streak >= 2 ? `Streak ×${game.streak}` : '';
  hud.hintCount.textContent = String(game.hintsLeft);
  hud.hintBtn.disabled = game.phase !== 'playing' || game.hintsLeft <= 0;
  hud.pauseBtn.firstChild.textContent = game.phase === 'paused' ? 'Resume' : 'Pause';
}

let toastTimer = null;
export function showToast(hud, text) {
  hud.toast.textContent = text;
  hud.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => hud.toast.classList.remove('show'), 1900);
}

function renderSceneChips(hud, game) {
  hud.sceneChips.replaceChildren(...SCENES.map((scene, index) => {
    const chip = document.createElement('span');
    chip.textContent = `${index + 1}. ${scene.title} · ${scene.differences.length}`;
    if (index < game.sceneIndex || game.phase === 'finished') chip.className = 'done';
    return chip;
  }));
}

export function showTitleOverlay(hud, game) {
  hud.overlayEyebrow.textContent = 'A SPOT-THE-DIFFERENCE HUNT';
  hud.overlayTitle.innerHTML = 'Two pictures.<br>Almost twins.';
  hud.overlayBody.textContent =
    `Five hand-drawn places hide ${totalDifferenceCount()} quiet changes between them. ` +
    'Click either picture where the twins disagree. A wrong click costs 5 seconds; ' +
    'a sharp eye builds a streak.';
  hud.overlayBtn.textContent = 'Start the hunt';
  renderSceneChips(hud, game);
  hud.overlay.classList.remove('hidden');
}

export function showSceneCompleteOverlay(hud, game, timeBonus) {
  hud.overlayEyebrow.textContent = `SCENE ${game.sceneIndex + 1} COMPLETE`;
  hud.overlayTitle.textContent = `${game.scene.title} — solved!`;
  hud.overlayBody.textContent =
    `Every difference found with ${game.formatTimeLeft()} to spare ` +
    `(+${timeBonus} time bonus). Score ${game.score.toLocaleString('en-US')}. ` +
    `Next: ${SCENES[game.sceneIndex + 1].title} — ${SCENES[game.sceneIndex + 1].tagline}`;
  hud.overlayBtn.textContent = `Enter ${SCENES[game.sceneIndex + 1].title}`;
  renderSceneChips(hud, game);
  hud.overlay.classList.remove('hidden');
}

export function showTimeUpOverlay(hud, game) {
  hud.overlayEyebrow.textContent = 'TIME UP';
  hud.overlayTitle.textContent = 'The twins keep their secrets…';
  hud.overlayBody.textContent =
    `${game.remainingCount} difference${game.remainingCount === 1 ? '' : 's'} stayed hidden in ` +
    `${game.scene.title}. The rings now show where they were — study them, then try again.`;
  hud.overlayBtn.textContent = 'Retry this scene';
  renderSceneChips(hud, game);
  hud.overlay.classList.remove('hidden');
}

export function showFinishedOverlay(hud, game) {
  hud.overlayEyebrow.textContent = 'ALL FIVE SCENES SOLVED';
  hud.overlayTitle.textContent = 'Eagle-eyed!';
  hud.overlayBody.textContent =
    `You found all ${totalDifferenceCount()} differences. Final score ` +
    `${game.score.toLocaleString('en-US')} · best streak ×${game.bestStreak} · ` +
    `${game.totalWrong} wrong clicks · ${game.totalHintsUsed} hints used.`;
  hud.overlayBtn.textContent = 'Play again';
  renderSceneChips(hud, game);
  hud.overlay.classList.remove('hidden');
}

export function showPausedOverlay(hud, game) {
  hud.overlayEyebrow.textContent = 'PAUSED';
  hud.overlayTitle.textContent = 'Tea break.';
  hud.overlayBody.textContent =
    `${game.scene.title}: ${game.foundCount} of ${game.scene.differences.length} found, ` +
    `${game.formatTimeLeft()} on the clock. The twins will wait.`;
  hud.overlayBtn.textContent = 'Resume';
  renderSceneChips(hud, game);
  hud.overlay.classList.remove('hidden');
}

export function hideOverlay(hud) {
  hud.overlay.classList.add('hidden');
}
