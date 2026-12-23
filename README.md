# marp-themes

Thèmes [Marp](https://marp.app/) (Markdown → HTML / PDF / PPTX).

> [!WARNING]
> **Dépôt expérimental, à usage personnel, pour la mise en forme de supports
> de cours.** Ce dépôt est public pour faciliter le partage et la
> consultation, mais il n'a pas vocation, dans un premier temps, à être
> utilisé par des tiers :
>
> - Aucun support ni suivi n'est garanti.
> - Les classes, variables et noms de thèmes peuvent changer sans préavis
>   tant que la version est en `0.x`.
> - Les issues et PR externes ne seront pas traitées.
> - Le contenu est en grande partie généré par IA (voir
>   [Contenu généré par IA](#contenu-généré-par-ia)).
> - Certains thèmes reproduisent l'identité visuelle d'un organisme : leur
>   usage est soumis à autorisation (voir
>   [Usage soumis à autorisation](#usage-soumis-à-autorisation)).
>
> Ces thèmes sont des interprétations de chartes graphiques pour Marp : ils
> ne constituent pas des outils officiels des organismes cités et ne
> remplacent pas leurs modèles officiels.

> [!WARNING]
> **Experimental repository, for personal use, to format course materials.**
> This repository is public for sharing and reference, but it is not
> intended, for now, to be used by third parties:
>
> - No support or maintenance is guaranteed.
> - Classes, variables and theme names may change without notice while the
>   version is `0.x`.
> - External issues and PRs will not be addressed.
> - Most of the content is AI-generated (see
>   [Contenu généré par IA](#contenu-généré-par-ia), in French).
> - Some themes reproduce the visual identity of an organization: their use
>   is subject to authorization (see
>   [Usage soumis à autorisation](#usage-soumis-à-autorisation), in French).
>
> These themes are interpretations of visual identity guidelines for Marp:
> they are not official tools of the organizations mentioned and do not
> replace their official templates.

## Principes

- Tous les thèmes partagent les mêmes classes de mise en page (`title`,
  `chapter`, `aside`, `columns`, `center`, `accent`, `invert`, `end`,
  `full`) : changer de thème ne demande pas de retoucher le Markdown.
- Les thèmes prêts à l'emploi sont dans [`dist/`](dist/) : un fichier CSS
  autonome par thème (logos et habillages embarqués en data URI).

## Thèmes

| Thème                                           | Description                                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [geodata-paris](themes/geodata-paris/README.md) | Charte graphique de [Géodata Paris](https://geodata-paris.fr/fr/charte-graphique-et-outils) (octobre 2025), avec la skill d'écriture `marp-geodata-paris`. |
| [neutral](themes/neutral/README.md) | Thème sobre sans identité d'organisme (palette ardoise, polices système), libre d'usage. |

## Prendre en main

Le deck [`examples/prise-en-main.md`](examples/prise-en-main.md) est à la
fois une formation et une démonstration : il présente Marp et ce dépôt,
guide l'installation et l'export, puis montre les syntaxes Marp et chaque
mise en page en affichant sur la diapositive le Markdown qui la produit.
Il s'affiche avec tous les thèmes : changer la ligne `theme:` de l'en-tête
ou forcer le thème à l'export.

```bash
npx -y @marp-team/marp-cli@latest --html --allow-local-files --theme-set dist/ \
  --theme geodata-paris -o prise-en-main.pdf -- examples/prise-en-main.md
```

## Utilisation

Dans l'en-tête du deck :

```markdown
---
marp: true
theme: geodata-paris
paginate: true
---
```

### Dépendance npm (tag Git)

Le paquet `@mborne/marp-themes` n'est pas publié sur le registre npm :
le référencer par un tag du dépôt GitHub.

```bash
npm install --save-dev github:mborne/marp-themes#v0.1.2 @marp-team/marp-cli
npx marp --html --theme-set node_modules/@mborne/marp-themes/dist/ deck.md -o deck.pdf
```

Les CSS d'un tag sont aussi servis par jsDelivr, par exemple
<https://cdn.jsdelivr.net/gh/mborne/marp-themes@v0.1.2/dist/geodata-paris.css>.

### Marp CLI depuis un clone

```bash
# un thème
npx -y @marp-team/marp-cli@latest --html --theme-set dist/geodata-paris.css deck.md -o deck.pdf
# tous les thèmes du dépôt
npx -y @marp-team/marp-cli@latest --html --theme-set dist/ deck.md -o deck.html
```

- `--html` est requis pour les mises en page qui utilisent des blocs HTML.
- `--allow-local-files` est requis en PDF/PPTX si le deck référence des
  images locales.
- Si aucun navigateur n'est trouvé : `export CHROME_PATH=$(which chromium)`.

### Marp for VS Code

Installer l'extension
[Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode)
(`marp-team.marp-vscode`), puis déclarer le thème dans `.vscode/settings.json`, par son URL CDN ou par un
chemin local (copie du CSS ou `node_modules`) :

```json
{
  "markdown.marp.themes": [
    "https://cdn.jsdelivr.net/gh/mborne/marp-themes@v0.1.2/dist/geodata-paris.css"
  ],
  "markdown.marp.enableHtml": true
}
```

## Développement

```text
themes/_shared/
└── layout.css       # socle commun : structure et classes de mise en page
themes/<nom>/
├── <nom>.base.css   # source du thème (@theme <nom>, inclut le socle commun)
├── assets/          # images référencées par url("assets/…")
├── examples/        # apercu.png, généré par npm run preview
├── skill/           # skill d'agent propre au thème (facultatif)
└── README.md
dist/<nom>.css       # généré : ne pas éditer
examples/
├── prise-en-main.md # deck de formation, commun à tous les thèmes
└── assets/          # images du deck
```

```bash
npm install
npm run build      # themes/*/<nom>.base.css → dist/<nom>.css
npm run examples   # build + rendu HTML du deck avec chaque thème : build/<nom>/
npm run preview    # idem + régénère themes/<nom>/examples/apercu.png
npm run watch      # serveur de prévisualisation du deck
```

`npm run preview` requiert Chrome ou Chromium (`CHROME_PATH` si le
navigateur n'est pas trouvé). Les diapositives de la planche d'aperçu sont
listées dans `scripts/examples.mjs`.

Nouvelle version : `npm version patch|minor` (met à jour `package.json`,
commite et crée le tag `vX.Y.Z`), puis `git push --follow-tags`. Vérifier
que `dist/` est à jour (`npm run build`) avant.
Mettre aussi à jour les tags cités dans ce README, dans le deck et dans la
skill [`marp-geodata-paris`](themes/geodata-paris/skill/marp-geodata-paris/SKILL.md).

`scripts/build.mjs` remplace chaque commentaire `/* @include _shared/layout.css */`
par le socle commun, puis embarque en data URI toute référence
`url("assets/…")` du CSS source. `dist/` est versionné pour pouvoir utiliser les thèmes sans
étape de build.

Note : Marpit supprime `content` des règles `::after` des thèmes ; pour
masquer la pagination, utiliser `display: none`.

## Contribuer

Les conventions du dépôt (structure, contrat commun des thèmes, ajout d'un
thème, commandes, polices et logos, langue, Git et versions) sont décrites
dans [`AGENTS.md`](AGENTS.md), lu aussi par les agents de code (`CLAUDE.md`
y renvoie).

## Contenu généré par IA

Le contenu de ce dépôt a été produit en grande partie avec l'assistance
d'une IA (Claude Code) sans relecture complète. Vérifiez les résultats
avant toute diffusion.

## Usage soumis à autorisation

Certains thèmes reproduisent l'identité visuelle et les logos d'un organisme
(ex. `geodata-paris`). Leur usage est réservé aux personnes autorisées par
cet organisme à communiquer sous sa marque : voir l'avertissement du README
de chaque thème.

## Licence

Code et CSS sous licence [MIT](LICENSE). Les logos présents dans
`themes/*/assets/` restent la propriété de leurs détenteurs respectifs (voir
le README de chaque thème). Les polices embarquées sont sous
[SIL Open Font License 1.1](https://openfontlicense.org/).
