// Twinlight game rules, kept apart from rendering: scene progression,
// found-set tracking, timer, score, streaks, hints and penalties.
// The renderer asks this object what happened; it never draws.

import { SCENES } from './scene-catalog.js';

export const WRONG_CLICK_PENALTY_SECONDS = 5;
export const HINT_SCORE_COST = 150;

export class TwinlightGame {
  constructor() {
    this.resetRun();
  }

  resetRun() {
    this.phase = 'title'; // title | playing | paused | scene-complete | time-up | finished
    this.sceneIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.totalWrong = 0;
    this.totalHintsUsed = 0;
    this.bestStreak = 0;
    this.prepareScene(0);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get foundCount() {
    return this.found.size;
  }

  get remainingCount() {
    return this.scene.differences.length - this.found.size;
  }

  get isLastScene() {
    return this.sceneIndex === SCENES.length - 1;
  }

  prepareScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.timeLeft = this.scene.seconds;
    this.hintsLeft = this.scene.hints;
    this.streak = 0;
    this.sceneWrong = 0;
    this.lastTickSecond = Math.ceil(this.timeLeft);
  }

  startRun() {
    this.resetRun();
    this.phase = 'playing';
  }

  startScene(index) {
    this.prepareScene(index);
    this.phase = 'playing';
  }

  // Returns {kind:'found', index, points} | {kind:'already'} | {kind:'wrong'}.
  // A click counts on either panel, so coordinates are picture-space only.
  registerClick(x, y) {
    if (this.phase !== 'playing') return { kind: 'ignored' };
    let nearest = -1;
    let nearestDistance = Infinity;
    this.scene.differences.forEach((difference, index) => {
      const distance = Math.hypot(x - difference.x, y - difference.y);
      if (distance <= difference.r && distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    if (nearest === -1) {
      this.streak = 0;
      this.sceneWrong += 1;
      this.totalWrong += 1;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_CLICK_PENALTY_SECONDS);
      if (this.timeLeft <= 0) this.phase = 'time-up';
      return { kind: 'wrong' };
    }
    if (this.found.has(nearest)) return { kind: 'already', index: nearest };
    this.found.add(nearest);
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.totalFound += 1;
    const points = 100 + (this.streak - 1) * 25;
    this.score += points;
    if (this.remainingCount === 0) {
      const timeBonus = Math.round(this.timeLeft) * 5;
      this.score += timeBonus;
      this.phase = this.isLastScene ? 'finished' : 'scene-complete';
      return { kind: 'found', index: nearest, points, sceneComplete: true, timeBonus };
    }
    return { kind: 'found', index: nearest, points };
  }

  // Spend a hint on a random unfound difference; returns its index or -1.
  spendHint(random = Math.random) {
    if (this.phase !== 'playing' || this.hintsLeft <= 0) return -1;
    const unfound = this.scene.differences
      .map((_, index) => index)
      .filter((index) => !this.found.has(index));
    if (!unfound.length) return -1;
    this.hintsLeft -= 1;
    this.totalHintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_SCORE_COST);
    this.streak = 0;
    return unfound[Math.floor(random() * unfound.length)];
  }

  // Advance the clock; returns 'tick' in the final ten seconds,
  // 'time-up' when it expires, otherwise null.
  advanceTime(deltaSeconds) {
    if (this.phase !== 'playing') return null;
    this.timeLeft = Math.max(0, this.timeLeft - deltaSeconds);
    const wholeSecond = Math.ceil(this.timeLeft);
    if (this.timeLeft <= 0) {
      this.phase = 'time-up';
      return 'time-up';
    }
    if (wholeSecond !== this.lastTickSecond) {
      this.lastTickSecond = wholeSecond;
      if (wholeSecond <= 10) return 'tick';
    }
    return null;
  }

  togglePause() {
    if (this.phase === 'playing') this.phase = 'paused';
    else if (this.phase === 'paused') this.phase = 'playing';
    return this.phase;
  }

  restartScene() {
    const index = this.sceneIndex;
    // Rewinding a scene also rewinds what it earned, so score stays honest:
    // simplest fair rule is to keep run score but reset the scene itself.
    this.prepareScene(index);
    this.phase = 'playing';
  }

  advanceToNextScene() {
    if (!this.isLastScene) this.startScene(this.sceneIndex + 1);
  }

  formatTimeLeft() {
    const total = Math.ceil(this.timeLeft);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }
}
