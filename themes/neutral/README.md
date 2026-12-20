# neutral

Thème Marp sobre, sans identité visuelle d'organisme : palette ardoise avec
un accent bleu, polices système, pagination « 2 / 7 » en bas à droite.

Il utilise les mêmes classes de mise en page que les autres thèmes du dépôt
([socle commun](../_shared/layout.css)) : un deck écrit pour
`geodata-paris` s'affiche avec `neutral` en changeant seulement `theme:`.

![Aperçu du thème neutral](examples/apercu.png)

Exemple complet et formation à Marp :
[`examples/prise-en-main.md`](../../examples/prise-en-main.md), deck commun à
tous les thèmes, écrit avec `theme: neutral`.

## En-tête

```markdown
---
marp: true
theme: neutral
paginate: true
lang: fr
title: Titre de la présentation
footer: Nom de l'événement — JJ/MM/AAAA
---
```

## Mises en page

Appliquer avec `<!-- _class: nom -->` en tête de diapositive.

| Classe | Rôle | Structure Markdown attendue |
| --- | --- | --- |
| `title` | Couverture, aplat sombre | `###### surtitre` (facultatif), `# Début du titre **fin en gras**`, `## sous-titre` (facultatif), paragraphes = date / lieu / auteur·ices |
| *(aucune)* | Contenu standard, fond blanc | `## Titre`, `### chapô` (facultatif), texte, listes, tableaux, code, images |
| `aside` | Contenu + colonne étroite à gauche (accroches, sommaire) | le **premier** blockquote `> …` devient la colonne de gauche, puis `## Titre`… |
| `columns` | Deux colonnes (requiert `--html`) | `## Titre` puis `<div class="col">` … `</div>` ×2 (lignes vides autour du Markdown) |
| `center` | Message ou chiffre clé centré | `<div class="figure">93 %</div>` + `### légende` |
| `chapter` | Intercalaire de partie, aplat sombre | `###### 01` (numéro), `# Titre **de partie**`, `## sous-titre` |
| `accent` | Mise en avant sur aplat clair | titre + liste courte, ou citation `>` |
| `invert` | Mise en avant sur aplat très sombre | titre + liste courte, ou citation `>` |
| `end` | Clôture, aplat sombre centré | `# **Merci**`, contacts |
| `full` | Image pleine page sans pagination | `![bg](image.jpg)` |

Directives utiles : `<!-- _paginate: skip -->` (couverture, clôture),
`<!-- _paginate: hold -->` (intercalaires non comptés),
`<!-- _footer: "" -->` (masquer le pied de page).

Classes de texte (HTML) : `.primary`, `.accent-color`, `.small`, `.source`
(mention de source en bas de diapo), `.figure` (chiffre clé). `<mark>`
surligne en jaune.

## Personnalisation

Les couleurs, polices et marges sont des variables CSS redéfinissables, par
exemple dans un bloc `<style>` du deck (avec `--html`) :

```html
<style>
section {
  --primary: #14532d;
  --accent: #16a34a;
  --cover-bg: #14532d;
}
</style>
```

Principales variables : `--primary`, `--accent`, `--text`, `--muted`,
`--background`, `--cover-bg`, `--cover-highlight`, `--accent-bg`,
`--accent-text`, `--invert-bg`, `--invert-highlight`, `--font-heading`,
`--font-body`, `--font-mono`, `--margin-x` (liste complète dans
[`themes/_shared/layout.css`](../_shared/layout.css)).

## Polices

Le thème utilise les polices système (`system-ui`…) : aucun fichier embarqué
ni accès réseau, mais le rendu varie selon la machine (Segoe UI sous
Windows, San Francisco sous macOS, selon la distribution sous Linux). Pour un
rendu identique partout, installer et déclarer une police dans
`--font-heading` / `--font-body`.

## Licence

[MIT](../../LICENSE), sans restriction d'usage.
