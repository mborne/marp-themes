#!/usr/bin/env node
/**
 * Génère dist/<nom>.css pour chaque themes/<nom>/<nom>.base.css.
 *
 * Chaque commentaire CSS « @include <chemin> » seul sur sa ligne est remplacé
 * par le contenu du fichier désigné (chemin relatif à themes/, ex.
 * _shared/layout.css) : socle commun de mise en page partagé par les thèmes.
 * Les dossiers themes/_* ne sont pas des thèmes.
 *
 * Toute référence url("assets/…") (relative au dossier du thème) est
 * embarquée en data URI : le thème généré est autonome, aucun chemin relatif
 * n'est à résoudre au moment du rendu (CLI, VS Code, PDF, PPTX).
 *
 * Usage : node scripts/build.mjs [nom …]
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const THEMES = join(ROOT, 'themes');
const DIST = join(ROOT, 'dist');

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const INCLUDE = /^\/\* @include ([\w./-]+) \*\/$/gm;
const ASSET_URL = /url\(\s*(['"]?)(assets\/[\w./-]+)\1\s*\)/g;

function build(name) {
  const dir = join(THEMES, name);
  const src = join(dir, `${name}.base.css`);
  if (!existsSync(src)) throw new Error(`thème introuvable : ${relative(ROOT, src)}`);

  let css = readFileSync(src, 'utf8');
  if (!new RegExp(`@theme\\s+${name}\\b`).test(css)) {
    throw new Error(`${relative(ROOT, src)} doit déclarer « @theme ${name} »`);
  }
  css = css.replace(INCLUDE, (_, path) => {
    const file = join(THEMES, path);
    if (!existsSync(file)) throw new Error(`fichier inclus introuvable : ${relative(ROOT, file)}`);
    return readFileSync(file, 'utf8').trimEnd();
  });
  css = css.replace(/^ \* SOURCE DU THÈME : .*$/m, ` * FICHIER GÉNÉRÉ — éditer themes/${name}/${name}.base.css puis relancer`);
  css = css.replace(ASSET_URL, (_, _q, path) => {
    const file = join(dir, path);
    const mime = MIME[extname(file).toLowerCase()];
    if (!mime) throw new Error(`type de fichier non géré : ${path}`);
    if (!existsSync(file)) throw new Error(`asset introuvable : ${relative(ROOT, file)}`);
    return `url("data:${mime};base64,${readFileSync(file).toString('base64')}")`;
  });

  mkdirSync(DIST, { recursive: true });
  const out = join(DIST, `${name}.css`);
  writeFileSync(out, css);
  console.log(`${relative(ROOT, out)} (${Math.round(statSync(out).size / 1024)} Ko)`);
}

const names = process.argv.slice(2);
const all = readdirSync(THEMES, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name);
for (const name of names.length ? names : all) build(name);
