#!/usr/bin/env node
/**
 * Rend le deck de prise en main (examples/prise-en-main.md) avec chaque
 * thème de dist/ : build/<thème>/prise-en-main.html (images du deck copiées
 * dans build/<thème>/assets/).
 *
 * Avec --preview, génère aussi l'aperçu de chaque thème
 * (themes/<thème>/examples/apercu.png) : une planche de quelques
 * diapositives rendues en PNG. Requiert Chrome ou Chromium (CHROME_PATH si
 * le navigateur n'est pas trouvé).
 *
 * Usage : node scripts/examples.mjs [--preview] [thème …]
 */
import { readdirSync, mkdirSync, writeFileSync, rmSync, existsSync, cpSync } from 'node:fs';
import { join, dirname, relative, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { marpCli } from '@marp-team/marp-cli';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DECK = join(ROOT, 'examples', 'prise-en-main.md');
const DIST = join(ROOT, 'dist');
const BUILD = join(ROOT, 'build');
const ASSETS = join(ROOT, 'examples', 'assets');

// Diapositives de la planche d'aperçu (numéros à partir de 1), 2 colonnes
const PREVIEW_SLIDES = [1, 2, 5, 6, 12, 13, 23, 24];
const PREVIEW_WIDTH = 480;
const PREVIEW_GAP = 12;

async function marp(args) {
  const code = await marpCli(['--html', '--allow-local-files', '--theme-set', DIST, ...args, '--', DECK]);
  if (code !== 0) throw new Error(`marp a échoué (code ${code}) : ${args.join(' ')}`);
}

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const name of ['google-chrome-stable', 'google-chrome', 'chromium-browser', 'chromium']) {
    try {
      return execFileSync('which', [name], { encoding: 'utf8' }).trim();
    } catch {
      // essayer le suivant
    }
  }
  throw new Error('Chrome / Chromium introuvable : définir CHROME_PATH');
}

async function preview(theme) {
  const dir = join(BUILD, theme, 'slides');
  rmSync(dir, { recursive: true, force: true });
  await marp(['--theme', theme, '--images', 'png', '-o', join(dir, 'slide.png')]);

  const height = Math.round((PREVIEW_WIDTH * 720) / 1280);
  const rows = Math.ceil(PREVIEW_SLIDES.length / 2);
  const width = 2 * PREVIEW_WIDTH + 3 * PREVIEW_GAP;
  const total = rows * height + (rows + 1) * PREVIEW_GAP;
  const imgs = PREVIEW_SLIDES.map((n) => {
    const file = join(dir, `slide.${String(n).padStart(3, '0')}.png`);
    if (!existsSync(file)) throw new Error(`diapositive ${n} absente du deck`);
    return `<img src="${basename(file)}">`;
  }).join('');
  const page = join(dir, 'apercu.html');
  writeFileSync(page, `<!DOCTYPE html><style>
html,body{margin:0;background:#d4d4d8}
body{display:grid;grid-template-columns:repeat(2,${PREVIEW_WIDTH}px);gap:${PREVIEW_GAP}px;padding:${PREVIEW_GAP}px}
img{width:${PREVIEW_WIDTH}px;height:${height}px;display:block}
</style>${imgs}`);

  const out = join(ROOT, 'themes', theme, 'examples', 'apercu.png');
  mkdirSync(dirname(out), { recursive: true });
  execFileSync(findChrome(), [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--no-sandbox',
    `--window-size=${width},${total}`, `--screenshot=${out}`, pathToFileURL(page).href,
  ], { stdio: 'ignore' });
  console.log(relative(ROOT, out));
}

const args = process.argv.slice(2);
const withPreview = args.includes('--preview');
const names = args.filter((a) => !a.startsWith('--'));
const all = readdirSync(DIST).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));

for (const theme of names.length ? names : all) {
  if (!all.includes(theme)) throw new Error(`thème absent de dist/ : ${theme}`);
  const html = join(BUILD, theme, 'prise-en-main.html');
  await marp(['--theme', theme, '-o', html]);
  cpSync(ASSETS, join(BUILD, theme, 'assets'), { recursive: true });
  console.log(relative(ROOT, html));
  if (withPreview) await preview(theme);
}
