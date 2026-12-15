// Twinlight — a spot-the-difference game of five hand-drawn twin pictures.
// This program hands the game in: it copies the static game/ folder and the
// screenshots/ folder beside this file into the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output in the grader) and writes
// dossier.json there with the vendored make.fun library, under the same
// caps the scorer applies. Node 22 standard library only; the game itself
// is plain HTML/CSS/ES modules with no build step and no network requests.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: serve game/ with any static server and open index.html.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget for the dossier the judge reads.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(sourceName: string): void {
  const source = join(repoRoot, sourceName);
  if (!existsSync(source)) {
    throw new Error(`Twinlight entry is missing its ${sourceName}/ folder`);
  }
  cpSync(source, join(outputDir, sourceName), { recursive: true });
}

function describeScreenshots(): string {
  const dir = join(outputDir, 'screenshots');
  return readdirSync(dir)
    .sort()
    .map((name) => `${name} (${statSync(join(dir, name)).size} bytes)`)
    .join(', ');
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Twinlight handed in: game/ + screenshots [${describeScreenshots()}]`);
  console.log(`dossier.json written (${dossier.length} bytes) to ${outputDir}`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier refused: ${error.message}`);
    console.error('Fix the named file, then run main.ts again before submitting.');
    process.exitCode = 1;
  } else {
    throw error;
  }
}
