# CODING.md

Guide de développement du dépôt `marp-themes` : structure, build, aperçus,
ajout d'un thème et publication d'une version. Le [README](README.md)
décrit l'usage des thèmes. Les règles de contribution (contrat des thèmes,
polices et assets, langue, Git) sont dans [AGENTS.md](AGENTS.md).

## Structure

```text
themes/_shared/
└── layout.css          # socle commun : structure et classes de mise en page
themes/<nom>/
├── <nom>.base.css      # source du thème : @theme <nom> + /* @include _shared/layout.css */
├── assets/             # images et polices référencées par url("assets/…")
├── examples/apercu.png # généré par npm run preview
├── skill/              # skill d'agent propre au thème (facultatif)
└── README.md           # présentation, classes propres, conditions d'usage
examples/
├── prise-en-main.md    # deck de formation, commun à tous les thèmes
└── assets/             # images du deck
scripts/
├── build.mjs           # themes/*/<nom>.base.css → dist/<nom>.css
└── examples.mjs        # rendu du deck par thème, aperçus
dist/<nom>.css          # GÉNÉRÉ, versionné : ne jamais éditer à la main
build/                  # sorties locales (ignoré par Git)
```

Les dossiers `themes/_*` ne sont pas des thèmes.

## Commandes

```bash
npm install
npm run build      # themes/*/<nom>.base.css → dist/<nom>.css
npm run examples   # build + rendu HTML du deck avec chaque thème : build/<nom>/prise-en-main.html
npm run preview    # idem + régénère themes/<nom>/examples/apercu.png
npm run watch      # serveur de prévisualisation de examples/
```

## Build

`scripts/build.mjs` construit un CSS par thème :

1. Il remplace chaque commentaire `/* @include <chemin> */` (seul sur sa
   ligne, chemin relatif à `themes/`) par le fichier inclus.
2. Il embarque en data URI toute référence `url("assets/…")`.
3. Il remplace la mention `SOURCE DU THÈME :` de l'en-tête par
   l'avertissement « FICHIER GÉNÉRÉ ».

Le CSS de `dist/` est donc **autonome** : aucun chemin relatif ni accès
réseau au rendu. Il est versionné pour que les thèmes s'utilisent sans
étape de build (tag Git, jsDelivr, VS Code).

## Aperçus

- `npm run preview` requiert Chrome ou Chromium. Si le navigateur n'est pas
  trouvé, définir `CHROME_PATH` (ex. `export CHROME_PATH=$(which chromium)`).
- Les numéros des diapositives de la planche d'aperçu sont dans
  `PREVIEW_SLIDES` (`scripts/examples.mjs`). Les mettre à jour si l'ordre du
  deck change.

## Ajouter un thème

1. `themes/<nom>/<nom>.base.css` : en-tête `@theme <nom>`, `@size 16:9
   1280px 720px`, commentaire décrivant les classes, inclusion du socle, puis
   les variables et l'habillage du thème.
2. `themes/<nom>/README.md`, sur le modèle des thèmes existants : aperçu,
   en-tête, tableau des mises en page, classes propres, polices, licence ou
   conditions d'usage.
3. `package.json` : entrée `"./<nom>.css": "./dist/<nom>.css"` dans
   `exports` et mot-clé dans `keywords`.
4. README racine : ligne dans le tableau des thèmes.
5. `npm run preview` : génère `dist/<nom>.css` et
   `themes/<nom>/examples/apercu.png`. Vérifier que tout le deck
   `examples/prise-en-main.md` s'affiche correctement avec le thème.

## Publier une version

Le paquet `@mborne/marp-themes` est **privé**, non publié sur npm : il est
référencé par tag Git.

1. Vérifier que `dist/` est à jour (`npm run build`).
2. `npm version patch|minor` : met à jour `version` dans `package.json`,
   commite et crée le tag `vX.Y.Z`.
3. `git push --follow-tags`.
4. Mettre à jour les tags cités dans le README, dans le deck
   `examples/prise-en-main.md` et dans la skill
   [`marp-geodata-paris`](themes/geodata-paris/skill/marp-geodata-paris/SKILL.md).

## Pièges Marp et Marpit

- Marpit supprime `content` des règles `::after` des thèmes. Pour masquer
  la pagination, utiliser `display: none`.
- Marp CLI : passer le fichier après `--` quand `--theme-set` précède
  (`--theme-set dist/ … -- deck.md`), sinon le `.md` est pris pour un thème.
