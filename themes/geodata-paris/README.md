# geodata-paris

Thème Marp inspiré de la
[charte graphique de Géodata Paris](https://geodata-paris.fr/fr/charte-graphique-et-outils)
(octobre 2025) : bleu `#2b317f`, titres Raleway extra-light / bold, texte
Roboto, logo, courbes de niveau, pagination « 02 / 35 ».

> [!IMPORTANT]
> **Usage réservé aux personnes autorisées par Géodata Paris.** Ce thème
> reproduit l'identité visuelle et les logos de Géodata Paris. Ne l'utiliser
> que pour des présentations faites au nom de Géodata Paris ou avec son
> autorisation (ex. dans le cadre d'une activité d'enseignement ou de
> recherche à l'école). Ce thème n'est pas un outil officiel de Géodata Paris
> et ne remplace pas son modèle PowerPoint. En cas de doute :
> <communication@geodata-paris.fr>.

![Aperçu du thème geodata-paris](examples/apercu.png)

Exemple complet et formation à Marp :
[`examples/prise-en-main.md`](../../examples/prise-en-main.md), deck commun à
tous les thèmes (remplacer `theme: neutral` par `theme: geodata-paris`, ou exporter
avec `--theme geodata-paris`).

## En-tête

```markdown
---
marp: true
theme: geodata-paris
paginate: true
lang: fr
title: Titre de la présentation
footer: Nom de l'événement — JJ/MM/AAAA
---
```

Les polices Raleway, Roboto (droit et italique) et Roboto Mono sont
embarquées dans le thème (polices variables, sous-ensemble latin) : aucun
accès réseau n'est nécessaire au rendu.

## Mises en page

Appliquer avec `<!-- _class: nom -->` en tête de diapositive. Ces classes
sont définies par le socle commun
[`themes/_shared/layout.css`](../_shared/layout.css) et partagées par tous
les thèmes du dépôt.

| Classe | Rôle | Structure Markdown attendue |
| --- | --- | --- |
| `title` | Couverture, aplat bleu | `###### surtitre` (facultatif), `# Début du titre **fin en gras**`, `## sous-titre` (facultatif), paragraphes = date / lieu / auteur·ices (alignés à droite) |
| *(aucune)* | Contenu standard, fond blanc | `## Titre`, `### chapô` (facultatif), texte, listes, tableaux, code, images |
| `aside` | Contenu + colonne étroite à gauche (accroches, sommaire) | le **premier** blockquote `> …` devient la colonne de gauche, puis `## Titre`… |
| `columns` | Deux colonnes (requiert `--html`) | `## Titre` puis `<div class="col">` … `</div>` ×2 (lignes vides autour du Markdown) |
| `center` | Message ou chiffre clé centré | `<div class="figure">93 %</div>` + `### légende` |
| `chapter` | Intercalaire de partie, aplat bleu | `###### 01` (numéro, en jaune), `# Titre **de partie**`, `## sous-titre` |
| `accent` | Mise en avant sur aplat secondaire sable doré | titre + liste courte, ou citation `>` |
| `invert` | Mise en avant sur aplat secondaire violet foncé | titre + liste courte, ou citation `>` |
| `end` | Clôture, aplat bleu centré | `# **Merci**`, contacts |
| `full` | Image pleine page sans logo ni pagination | `![bg](image.jpg)` |

Directives utiles : `<!-- _paginate: skip -->` (couverture, clôture),
`<!-- _paginate: hold -->` (intercalaires non comptés),
`<!-- _footer: "" -->` (masquer le pied de page).

Classes de texte (HTML) :

- communes à tous les thèmes : `.primary` (couleur principale), `.small`,
  `.source` (mention de source en bas de diapo), `.figure` (chiffre clé) ;
- propres à ce thème (couleurs d'accent de la charte) : `.blue`, `.purple`,
  `.mauve`, `.orange`, `.magenta`, `.brick`, `.raspberry`, `.yellow`.

`<mark>` surligne en jaune pâle (en jaune sur les aplats bleus).

Les couleurs de la charte sont exposées en variables CSS `--gp-*` (ex.
`var(--gp-bleu)`), les rôles communs en variables du socle (`--primary`,
`--accent-bg`, `--invert-bg`…).

> [!NOTE]
> Les classes étaient en français jusqu'à la v0.1.x (`titre`, `chapitre`,
> `colonnes`, `centre`, `fin`, `plein`, `sable`, `violet`, `.chiffre`,
> `.petit`, `.bleu`, `.violet`, `.brique`, `.framboise`, `.jaune`) : voir
> [#1](https://github.com/mborne/marp-themes/issues/1) pour la
> correspondance.

## Règles d'usage et skill `marp-geodata-paris`

Le thème ne fait que la mise en forme. Les règles d'écriture de la marque
(nom « Géodata Paris », usage des couleurs d'accent, logos des tutelles…)
sont portées par la skill [`marp-geodata-paris`](skill/marp-geodata-paris/SKILL.md),
avec une synthèse de la charte dans
[`references/charte.md`](skill/marp-geodata-paris/references/charte.md).
Cette skill, destinée aux agents de code (Claude Code…), ne contient pas de
copie du thème : elle utilise `dist/geodata-paris.css`.

L'avertissement d'usage ci-dessus s'applique aussi aux présentations
produites avec la skill.

### Installer la skill

Lier (ou copier) le dossier de la skill dans `~/.claude/skills/` (skills
personnelles) ou dans `.claude/skills/` d'un projet. Depuis un clone du
dépôt, un lien symbolique suit les évolutions du thème et permet à la skill
de trouver `dist/geodata-paris.css` dans le clone :

```bash
git clone https://github.com/mborne/marp-themes.git
mkdir -p ~/.claude/skills
ln -s "$PWD/marp-themes/themes/geodata-paris/skill/marp-geodata-paris" ~/.claude/skills/marp-geodata-paris
```

Dans un projet qui dépend du paquet (`npm install --save-dev
github:mborne/marp-themes#vX.Y.Z`), la skill est aussi fournie dans
`node_modules/@mborne/marp-themes/themes/geodata-paris/skill/marp-geodata-paris/`.
Une copie isolée de la skill télécharge le thème depuis jsDelivr.

Exemple de demande : « fais-moi des slides marp pour mon cours à
l'ENSG ».

> [!NOTE]
> Cette skill remplace `marp-geodata` du dépôt
> [mborne/skills](https://github.com/mborne/skills), qui embarquait sa
> propre copie du thème sous le nom `geodata` et des classes en français :
> la correspondance des classes figure dans le `SKILL.md`.

## Logos

Les logos de [`assets/`](assets/) sont la propriété de Géodata Paris et sont
repris tels que publiés sur
<https://geodata-paris.fr/fr/charte-graphique-et-outils>. Ils ne sont pas
couverts par la licence MIT du dépôt.

## Polices

Les fichiers de [`assets/fonts/`](assets/fonts/) proviennent de
[Fontsource](https://fontsource.org/) (paquets `@fontsource-variable/*`,
sous-ensemble latin) et sont distribués sous
[SIL Open Font License 1.1](https://openfontlicense.org/) : voir les
fichiers `OFL-*.txt`. Les mentions de copyright et le texte de la licence
sont aussi reproduits en commentaire dans `dist/geodata-paris.css`, qui
peut ainsi circuler seul.
