# AGENTS.md

Règles de contribution au dépôt `marp-themes` (thèmes
[Marp](https://marp.app/) : Markdown → HTML / PDF / PPTX), pour les agents
de code comme pour les contributeurs.

- Le [README](README.md) décrit l'usage des thèmes.
- [CODING.md](CODING.md) décrit le fonctionnement du dépôt : structure,
  commandes, build, aperçus, ajout d'un thème, publication d'une version et
  pièges Marp. Le lire avant toute modification.
- Ce fichier fixe les règles à respecter.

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

## Fichiers générés et vérifications

- `dist/` est **généré** et versionné : ne jamais l'éditer à la main.
- Après **toute** modification d'un CSS source ou d'un asset : `npm run
  build`, et commiter `dist/` avec la source.
- Après une modification visible (CSS, deck) : `npm run preview` et
  commiter les `apercu.png`. Vérifier le rendu des diapositives touchées
  avec **chaque** thème.
- Un nouveau thème suit la procédure « Ajouter un thème » de
  [CODING.md](CODING.md), jusqu'à la vérification du deck complet.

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
[`marp-geodata-paris`](themes/geodata-paris/skill/marp-geodata-paris/SKILL.md),
rangée avec le thème. Une skill propre à un thème va dans
`themes/<nom>/skill/`.

## Rédaction

Listes à puces (README, AGENTS.md, CODING.md, deck, skills) :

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
- Une nouvelle version suit la procédure « Publier une version » de
  [CODING.md](CODING.md) : `dist/` à jour avant le tag, puis tags cités
  mis à jour.
- Changement de classes ou de variables qui casse les decks existants :
  version mineure (`0.x` → `0.x+1`), avec une note de correspondance dans
  le README du thème.

## Contenu généré par IA

Une grande partie du dépôt est produite avec l'assistance d'une IA.
La section « Contenu généré par IA » du README racine doit être
conservée.
