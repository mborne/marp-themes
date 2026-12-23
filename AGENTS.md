# AGENTS.md

Conventions du dépôt `marp-themes` (thèmes [Marp](https://marp.app/) :
Markdown → HTML / PDF / PPTX), pour les agents de code comme pour les
contributeurs. Le [README](README.md) décrit l'usage. Ce fichier décrit
comment faire évoluer le dépôt.

## Structure

```text
themes/_shared/layout.css      # socle commun : structure et classes de mise en page
themes/<nom>/<nom>.base.css    # source du thème : @theme <nom> + /* @include _shared/layout.css */
themes/<nom>/assets/           # images et polices référencées par url("assets/…")
themes/<nom>/examples/apercu.png  # généré par npm run preview
themes/<nom>/README.md         # présentation, classes propres, conditions d'usage
examples/prise-en-main.md      # deck de formation, commun à tous les thèmes
examples/assets/               # images du deck
scripts/build.mjs              # themes/*/<nom>.base.css → dist/<nom>.css
scripts/examples.mjs           # rendu du deck par thème, aperçus
dist/<nom>.css                 # GÉNÉRÉ, versionné : ne jamais éditer à la main
build/                         # sorties locales (ignoré par Git)
```

- Les dossiers `themes/_*` ne sont pas des thèmes.
- `scripts/build.mjs` remplace chaque commentaire `/* @include <chemin> */`
  (seul sur sa ligne, chemin relatif à `themes/`) par le fichier inclus, puis
  embarque en data URI toute référence `url("assets/…")`. Le CSS de `dist/`
  est **autonome** : aucun chemin relatif ni accès réseau au rendu.
- `dist/` est versionné pour que les thèmes s'utilisent sans étape de build
  (tag Git, jsDelivr, VS Code).

## Contrat des thèmes

Un deck écrit pour un thème doit s'afficher avec un autre en changeant
**seulement** `theme:`. Donc :

- Tous les thèmes incluent `themes/_shared/layout.css` et gardent les mêmes
  classes de diapositive : `title`, `chapter`, `aside`, `columns` (+ `.col`),
  `center`, `accent`, `invert`, `end`, `full`.
- Les mêmes utilitaires : `.primary`, `.small`, `.source`, `.figure`.
- Un thème personnalise le socle en redéfinissant ses **variables** dans sa
  propre règle `section {}` (`--primary`, `--cover-bg`, `--font-heading`…),
  plutôt qu'en réécrivant les règles de mise en page.
- Les classes propres à un thème (ex. couleurs d'accent `.blue`, `.brick` de
  `geodata-paris`) sont permises, mais documentées dans le README du thème
  comme non portables.
- Les noms de classes et de variables sont **en anglais**.
- Une classe nouvelle ou modifiée va dans le socle commun, pour tous les
  thèmes à la fois. Elle doit aussi être montrée dans
  `examples/prise-en-main.md`.
- Marpit supprime `content` des règles `::after` des thèmes : pour masquer la
  pagination, utiliser `display: none`.

## Ajouter un thème

1. `themes/<nom>/<nom>.base.css` : en-tête `@theme <nom>`, `@size 16:9
   1280px 720px`, commentaire décrivant les classes, inclusion du socle, puis
   les variables et l'habillage du thème. La mention `SOURCE DU THÈME :` de
   l'en-tête est remplacée au build par l'avertissement « FICHIER GÉNÉRÉ ».
2. `themes/<nom>/README.md`, sur le modèle des thèmes existants : aperçu, en-tête,
   tableau des mises en page, classes propres, polices, licence ou
   conditions d'usage.
3. `package.json` : entrée `"./<nom>.css": "./dist/<nom>.css"` dans
   `exports` et mot-clé dans `keywords`.
4. README racine : ligne dans le tableau des thèmes.
5. `npm run preview` : génère `dist/<nom>.css` et
   `themes/<nom>/examples/apercu.png`. Vérifier que tout le deck
   `examples/prise-en-main.md` s'affiche correctement avec le thème.

## Commandes

```bash
npm install
npm run build      # régénère dist/
npm run examples   # build + build/<thème>/prise-en-main.html
npm run preview    # idem + themes/<thème>/examples/apercu.png (Chrome/Chromium, CHROME_PATH)
npm run watch      # serveur de prévisualisation de examples/
```

- Après **toute** modification d'un CSS source ou d'un asset : `npm run
  build`, et commiter `dist/` avec la source.
- Après une modification visible (CSS, deck) : `npm run preview` et
  commiter les `apercu.png`. Vérifier le rendu des diapositives touchées
  avec **chaque** thème.
- Les numéros de diapositives de la planche d'aperçu sont dans
  `PREVIEW_SLIDES` (`scripts/examples.mjs`) : les mettre à jour si l'ordre
  du deck change.
- Marp CLI : passer le fichier après `--` quand `--theme-set` précède
  (`--theme-set dist/ … -- deck.md`), sinon le `.md` est pris pour un thème.

## Deck de prise en main

`examples/prise-en-main.md` est à la fois la formation, la démonstration et
la source des aperçus. Il est écrit avec `theme: neutral` (libre d'usage) et
rendu avec les autres thèmes par `--theme`. Chaque notion tient sur une
diapositive qui affiche le Markdown qui la produit, avec un lien vers la
documentation Marp correspondante. Il n'y a pas de copie de l'exemple par
thème.

## Polices et assets

- Polices **libres uniquement** (SIL OFL 1.1 ou équivalent), embarquées en
  woff2 dans `themes/<nom>/assets/fonts/` avec leur fichier `OFL-*.txt`.
  Leur notice de licence est reproduite dans un commentaire `/*! … */` du CSS
  source : ce commentaire est conservé dans `dist/`, qui peut ainsi circuler seul.
- Logos et identité visuelle d'un organisme : seulement dans un thème dont
  l'usage est **soumis à autorisation**, avec un avertissement dans le README
  du thème et dans l'en-tête de son CSS. Les logos restent hors licence MIT.
- Pas de dépendance réseau au rendu (pas de Google Fonts, pas d'image
  distante dans les thèmes).

## Conventions d'écriture propres à un organisme

Le thème ne fait que la mise en forme. Les règles d'écriture de Géodata
Paris (nom de la marque, usage des couleurs, logos) relèvent de la skill
`marp-geodata`, actuellement dans
[mborne/skills](https://github.com/mborne/skills/tree/main/skills/marp-geodata)
et à intégrer à ce dépôt sous le nom `marp-geodata-paris`
([#6](https://github.com/mborne/marp-themes/issues/6)).

## Rédaction

Listes à puces (README, AGENTS.md, deck, skills) :

- Une puce est une phrase : elle commence par une majuscule et se termine
  par un point.
- Pas de point-virgule en fin de puce, ni de phrase unique découpée en
  puces.
- Une puce qui commence par un nom de fichier ou un terme de code (ex.
  `SKILL.md`) garde ce terme tel quel, puis suit la même règle.

## Langue

- Documentation, commentaires, messages de commit, issues et PR : **français**.
- Classes CSS, variables CSS, noms de thèmes et de fichiers de code :
  **anglais**. Les noms de fichiers d'exemples peuvent rester en français
  (`prise-en-main.md`, `apercu.png`).
- Seul l'avertissement en tête du README racine est en anglais, pour les
  lecteurs non francophones : il signale que le reste du dépôt est en
  français.

## Git et versions

- Pas de commit direct sur `main` : branche `feat/…`, `fix/…` ou `docs/…`,
  puis PR liée à son issue (`Closes #N`).
- Messages de commit courts, en français, en phrase nominale (ex.
  « Thème neutral sur le socle commun »).
- Le paquet `@mborne/marp-themes` est **privé**, non publié sur npm : il
  est référencé par tag Git. Nouvelle version : `npm version patch|minor`
  (aligne `version` dans `package.json` et crée le tag `vX.Y.Z`), puis
  `git push --follow-tags`. Avant le tag, `dist/` doit être à jour. Mettre
  aussi à jour les tags cités dans le README et dans le deck.
- Changement de classes ou de variables qui casse les decks existants :
  version mineure (`0.x` → `0.x+1`), avec une note de correspondance dans
  le README du thème.

## Contenu généré par IA

Une grande partie du dépôt est produite avec l'assistance d'une IA.
La section « Contenu généré par IA » du README racine doit être
conservée.
