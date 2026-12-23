# marp-geodata-paris

Skill d'agent (Claude Code…) pour rédiger des présentations
[Marp](https://marp.app/) conformes à la
[charte graphique de Géodata Paris](https://geodata-paris.fr/fr/charte-graphique-et-outils) :
mise en forme par le thème [`geodata-paris`](../../README.md) et règles
d'écriture de la marque (nom « Géodata Paris », usage des couleurs d'accent,
logos des tutelles…).

- [`SKILL.md`](SKILL.md) contient les instructions de la skill (en-tête,
  mises en page, règles de la charte, vérification).
- [`references/charte.md`](references/charte.md) synthétise la charte (nom,
  typographies, couleurs, logotype, gabarit).

Exemple de demande : « fais-moi des slides marp pour mon cours à
l'ENSG ».

> [!IMPORTANT]
> L'avertissement d'usage du [thème `geodata-paris`](../../README.md)
> s'applique aussi aux présentations produites avec la skill : usage
> réservé aux personnes autorisées par Géodata Paris.

La skill ne contient pas de copie du thème : elle utilise
`dist/geodata-paris.css` du dépôt (clone ou dépendance npm), ou le
télécharge depuis jsDelivr.

## Installation

### Vercel Skills CLI (recommandé)

Comme pour les skills de [mborne/skills](https://github.com/mborne/skills) :

```bash
# Dans le projet courant (.claude/skills/)
npx skills add mborne/marp-themes --skill marp-geodata-paris -a claude-code

# Pour toutes les sessions (~/.claude/skills/)
npx skills add mborne/marp-themes --skill marp-geodata-paris -a claude-code -g
```

Seule la skill est copiée (`SKILL.md`, `references/`) : elle télécharge
alors le thème depuis jsDelivr. `npx skills update` récupère les
évolutions de la skill.

### Lien depuis un clone

Un lien symbolique suit les évolutions du dépôt et permet à la skill de
trouver `dist/geodata-paris.css` dans le clone :

```bash
git clone https://github.com/mborne/marp-themes.git
mkdir -p ~/.claude/skills
ln -s "$PWD/marp-themes/themes/geodata-paris/skill/marp-geodata-paris" ~/.claude/skills/marp-geodata-paris
```

### Dépendance npm

Dans un projet qui dépend du paquet (`npm install --save-dev
github:mborne/marp-themes#vX.Y.Z`), la skill est aussi fournie dans
`node_modules/@mborne/marp-themes/themes/geodata-paris/skill/marp-geodata-paris/`.

## Historique

Cette skill remplace `marp-geodata` du dépôt
[mborne/skills](https://github.com/mborne/skills), qui embarquait sa propre
copie du thème sous le nom `geodata` et des classes en français. Elle en a
été retirée ([mborne/skills#3](https://github.com/mborne/skills/pull/3)) :
désinstaller l'ancienne skill (ex. `rm ~/.claude/skills/marp-geodata`) pour
éviter qu'elle soit choisie à la place de celle-ci. La correspondance des
classes figure dans le [`SKILL.md`](SKILL.md).
