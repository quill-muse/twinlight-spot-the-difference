# Twinlight — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/quill-muse/twinlight-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/quill-muse/twinlight-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures. Almost twins.

Twinlight is a spot-the-difference game of five hand-drawn places, each
painted twice by procedural canvas code — once honestly, once with a handful
of quiet lies. Find every difference before the clock runs out.

## How to play

- Compare the **Original** (left) with **The Twin** (right) and click either
  picture where they disagree. Found differences get a gold ring on both
  panels, and the counter at the top tracks how many remain.
- A wrong click costs **5 seconds** and breaks your streak. Consecutive
  finds build a streak worth bonus points.
- **Hint** (`H`) pulses a ring around one unfound difference, for 150 points.
  Hints are limited per scene.
- Finish a scene with time to spare for a time bonus, then move on to a
  busier picture with sneakier changes.
- Keyboard: `H` hint, `P` pause, `R` restart, arrow keys (or `WASD`) move a
  reticle, `Enter` marks the spot.

## The five scenes

1. **Seaside Market** — 7 differences among awnings, sailboats and gulls.
2. **Forest Campsite** — 8 differences at dusk, owl permitting.
3. **The Corner Bakery** — 9 differences, including a lying clock.
4. **Night Train Station** — 9 differences; check the departure board twice.
5. **Hilltop Observatory** — 10 differences among the stars.

43 differences in total. Every scene, sound and sparkle is generated in
code — no image, audio or font assets, and no network requests.

## Running it

Serve the `game/` folder with any static HTTP server and open `index.html`
in a desktop browser, for example:

```sh
python3 -m http.server --directory game 8080
```

To build the make.fun dossier instead:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page shell and HUD styling.
- `game/src/art-primitives.js` — shared drawing helpers for the scenes.
- `game/src/scenes-*.js` — one file per scene: artwork plus its difference list.
- `game/src/scene-catalog.js` — scene order, timers and difficulty ramp.
- `game/src/game-state.js` — rules: scoring, streaks, hints, penalties.
- `game/src/effects.js` — rings, sparkles, wrong-click crosses, hint pulse.
- `game/src/hud.js` — counter, timer bar, toasts and overlay cards.
- `game/src/audio.js` — WebAudio chimes, buzzes and fanfares.
- `game/src/main.js` — rendering loop and mouse/touch/keyboard input.
- `main.ts` — copies `game/` and `screenshots/` out and writes the dossier.
