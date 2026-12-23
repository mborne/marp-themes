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

- Communes à tous les thèmes : `.primary` (couleur principale), `.small`,
  `.source` (mention de source en bas de diapo), `.figure` (chiffre clé).
- Propres à ce thème (couleurs d'accent de la charte) : `.blue`, `.purple`,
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
sont portées par la skill d'agent
[`marp-geodata-paris`](skill/marp-geodata-paris/README.md) : voir son README
pour sa présentation et son installation.

## Logos

Les logos de [`assets/`](assets/) sont la propriété de Géodata Paris. Ils ne
sont pas couverts par la licence MIT du dépôt.

Ce sont des copies exactes, sans modification, des fichiers téléchargeables
dans la rubrique « Logos » de la page
[Charte graphique et outils](https://geodata-paris.fr/fr/charte-graphique-et-outils) :

| Fichier du dépôt | Fichier publié | SHA-256 |
| --- | --- | --- |
| [`geodata-paris-logo-couleur.png`](assets/geodata-paris-logo-couleur.png) | [Logo couleur Géodata Paris + baseline](https://geodata-paris.fr/files/ensg/2026-02/Ge%CC%81odata_Paris_baseline%402x.png) | `cd088817d2cc1f40f48f96e651d4e627aa6eae99099cbd243705cd7444d45f51` |
| [`geodata-paris-logo-blanc.png`](assets/geodata-paris-logo-blanc.png) | [Logo blanc Géodata Paris + baseline](https://geodata-paris.fr/files/ensg/2026-02/Ge%CC%81odata_Paris_baseline%20blanc%402x.png) | `6ccd18ce69973af47cf104975876550fb40c954532e05c910083d253e06661e5` |

Les empreintes ont été vérifiées le 23 décembre 2026 ; elles sont
identiques pour les images embarquées dans `dist/geodata-paris.css`.

## Polices

Les fichiers de [`assets/fonts/`](assets/fonts/) proviennent de
[Fontsource](https://fontsource.org/) (paquets `@fontsource-variable/*`,
sous-ensemble latin) et sont distribués sous
[SIL Open Font License 1.1](https://openfontlicense.org/) : voir les
fichiers `OFL-*.txt`. Les mentions de copyright et le texte de la licence
sont aussi reproduits en commentaire dans `dist/geodata-paris.css`, qui
peut ainsi circuler seul.
