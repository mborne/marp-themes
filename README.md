# marp-themes

Thèmes [Marp](https://marp.app/) (Markdown → HTML / PDF / PPTX).

> [!WARNING]
> **Dépôt expérimental.** Ces thèmes sont des interprétations de chartes
> graphiques pour Marp : ils ne constituent pas des outils officiels des
> organismes cités et ne remplacent pas leurs modèles officiels.

> [!CAUTION]
> **Contenu généré par IA.** Le contenu de ce dépôt a été produit en grande
> partie avec l'assistance d'une IA (Claude Code) puis relu. Vérifiez les
> résultats avant toute diffusion.

| Thème | Description |
| --- | --- |
| [geodata-paris](themes/geodata-paris/README.md) | Charte graphique de [Géodata Paris](https://geodata-paris.fr/fr/charte-graphique-et-outils) (octobre 2025). |

## Utilisation

Les thèmes prêts à l'emploi sont dans [`dist/`](dist/) : un fichier CSS
autonome par thème (logos et habillages embarqués en data URI).

Dans l'en-tête du deck :

```markdown
---
marp: true
theme: geodata-paris
paginate: true
---
```

### Marp CLI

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

Copier le CSS de `dist/` dans le projet et le déclarer dans
`.vscode/settings.json` :

```json
{
  "markdown.marp.themes": ["./geodata-paris.css"],
  "markdown.marp.enableHtml": true
}
```

## Développement

```text
themes/<nom>/
├── <nom>.base.css   # source du thème (@theme <nom>)
├── assets/          # images référencées par url("assets/…")
├── examples/        # deck de démonstration + aperçu
└── README.md
dist/<nom>.css       # généré : ne pas éditer
```

```bash
npm install
npm run build      # themes/*/<nom>.base.css → dist/<nom>.css
npm run examples   # build + rendu HTML des exemples dans build/
npm run watch      # serveur de prévisualisation des exemples
```

`scripts/build.mjs` embarque en data URI toute référence `url("assets/…")`
du CSS source. `dist/` est versionné pour pouvoir utiliser les thèmes sans
étape de build.

Note : Marpit supprime `content` des règles `::after` des thèmes ; pour
masquer la pagination, utiliser `display: none`.

## Licence

Code et CSS sous licence [MIT](LICENSE). Les logos présents dans
`themes/*/assets/` restent la propriété de leurs détenteurs respectifs (voir
le README de chaque thème).
