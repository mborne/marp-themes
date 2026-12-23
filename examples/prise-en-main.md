---
marp: true
theme: neutral
paginate: true
lang: fr
title: Prendre en main marp-themes
description: Formation à Marp et aux thèmes marp-themes, écrite avec marp-themes.
footer: Prendre en main marp-themes
---

<!--
Ce deck est à la fois la formation et la démonstration de marp-themes :
chaque diapositive montre le Markdown qui la produit. Il s'affiche avec
tous les thèmes du dépôt en changeant seulement la ligne « theme: ».
-->

<!-- _class: title -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

###### formation

# Prendre en main<br>**marp-themes**

## Des présentations écrites en Markdown, mises en forme par un thème

[github.com/mborne/marp-themes](https://github.com/mborne/marp-themes)

---

![bg right:42% contain](assets/chaine-marp.svg)

## Marp : des slides en Markdown

- Un fichier texte versionnable, `---` entre les diapositives
- Un **thème CSS** donne l'apparence
- [Marp CLI](https://github.com/marp-team/marp-cli) : export **HTML**, **PDF**, **PPTX**
- [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode) : aperçu en direct
- [Marpit](https://marpit.marp.app/) : directives, images, thèmes

<p class="source">Documentation : <a href="https://marp.app/">marp.app</a></p>

---

## marp-themes : un socle, plusieurs thèmes

| Thème           | Usage                                                  |
| --------------- | ------------------------------------------------------ |
| [`neutral`](https://github.com/mborne/marp-themes/tree/main/themes/neutral) | sobre, sans identité d'organisme, libre d'usage |
| [`geodata-paris`](https://github.com/mborne/marp-themes/tree/main/themes/geodata-paris) | charte de Géodata Paris, réservé aux personnes autorisées |

- Tous les thèmes partagent les **mêmes classes de mise en page**
- Chaque thème est **un seul fichier CSS** autonome (polices et logos embarqués)

<p class="source">Dépôt et documentation : <a href="https://github.com/mborne/marp-themes">github.com/mborne/marp-themes</a></p>

---

<!-- _class: center -->

<div class="figure">1 ligne</div>

### à modifier pour changer de thème

`theme: neutral` → `theme: geodata-paris`

---

<!-- _class: aside -->

> Installer et exporter
> Écrire un deck
> Les mises en page
> Aller plus loin

## Au programme

### Une formation qui se montre elle-même

- Chaque diapositive affiche **le Markdown qui la produit**
- Le même fichier s'affiche avec **tous les thèmes** du dépôt
- Source : [`examples/prise-en-main.md`](https://github.com/mborne/marp-themes/blob/main/examples/prise-en-main.md)

---

<!-- _class: chapter -->
<!-- _paginate: hold -->

###### 01

# Installer **et exporter**

## VS Code pour écrire, Marp CLI pour publier

---

## Prévisualiser dans VS Code

### Extension [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode) (`marp-team.marp-vscode`)

Dans `.vscode/settings.json`, déclarer le thème par son URL ou un chemin local :

```json
{
  "markdown.marp.themes": [
    "https://cdn.jsdelivr.net/gh/mborne/marp-themes@v0.2.1/dist/neutral.css"
  ],
  "markdown.marp.html": "all"
}
```

Le réglage `"markdown.marp.html": "all"` est nécessaire pour les mises en page en colonnes.

---

## Exporter avec Marp CLI

```bash
# depuis un clone du dépôt
npx @marp-team/marp-cli --html --theme-set dist/ deck.md -o deck.html
npx @marp-team/marp-cli --html --theme-set dist/ deck.md -o deck.pdf

# dans un projet : dépendance par tag Git
npm install --save-dev github:mborne/marp-themes#v0.2.1 @marp-team/marp-cli
npx marp --html --theme-set node_modules/@mborne/marp-themes/dist/ deck.md
```

- `--html` : autorise les blocs HTML (colonnes, utilitaires)
- `--allow-local-files` : images locales en PDF / PPTX
- `--theme neutral` : force un thème sans modifier le fichier

<p class="source">Toutes les options : <a href="https://github.com/marp-team/marp-cli">github.com/marp-team/marp-cli</a></p>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->

###### 02

# Écrire **un deck**

## En-tête, diapositives, directives, contenu

---

<!-- _class: columns -->

## L'en-tête du deck

<div class="col">

```yaml
---
marp: true
theme: neutral
paginate: true
lang: fr
title: Prendre en main…
footer: Prendre en main…
---
```

</div>
<div class="col">

- `marp: true` active Marp
- `theme` choisit le thème
- `paginate` numérote les pages
- `lang`, `title` : métadonnées
- `footer` : pied de page de toutes les diapositives

</div>

---

## Découper en diapositives

```markdown
## Première diapositive

Du texte, des listes, des images…

---

## Deuxième diapositive
```

- Une ligne `---` entourée de lignes vides **commence une diapositive**
- `##` pour le titre, `###` juste en dessous pour un **chapô**

---

## Directives d'une diapositive

| Directive (commentaire HTML)  | Effet                                     |
| ----------------------------- | ----------------------------------------- |
| `<!-- _class: chapter -->`    | applique une mise en page                 |
| `<!-- _paginate: skip -->`    | masque le numéro et ne compte pas la page |
| `<!-- _paginate: hold -->`    | affiche le numéro sans l'incrémenter      |
| `<!-- _footer: "" -->`        | masque le pied de page                    |

Avec `_`, la directive ne vaut que **pour cette diapositive** ; sans, elle vaut pour celle-ci **et les suivantes**.

<p class="source">Toutes les directives : <a href="https://marpit.marp.app/directives">marpit.marp.app/directives</a></p>

---

<!-- _class: columns -->

## Mettre en forme le texte

<div class="col">

```markdown
Du **gras**, de l'*italique*,
du `code` et un [lien](https://marp.app).

- Une liste
  - imbriquée
1. Une liste numérotée

<mark>Surligner</mark> (avec --html)
```

</div>
<div class="col">

Du **gras**, de l'*italique*,
du `code` et un [lien](https://marp.app).

- Une liste
  - imbriquée
1. Une liste numérotée

<mark>Surligner</mark> (avec --html)

</div>

---

## Les images

| Syntaxe                         | Effet                                       |
| ------------------------------- | ------------------------------------------- |
| `![](carte.png)`                | image dans le contenu                       |
| `![w:400](carte.png)`           | largeur fixée (aussi `h:`)                  |
| `![bg](carte.jpg)`              | fond de diapositive (rogné)                 |
| `![bg contain](carte.jpg)`      | fond entier, sans rognage                   |
| `![bg right:42%](carte.png)`    | fond sur une partie, le texte à côté        |

La diapositive « Marp » utilise `![bg right:42% contain](assets/chaine-marp.svg)`.

<p class="source">Syntaxe complète : <a href="https://marpit.marp.app/image-syntax">marpit.marp.app/image-syntax</a></p>

---

## Blocs de code

~~~markdown
```bash
gdalinfo carte.tif
```
~~~

```bash
gdalinfo carte.tif
```

- Préciser le langage après les ` ``` ` pour la coloration syntaxique
- Les blocs de code ne sont **jamais interprétés** : on peut y montrer des directives

---

## Notes de l'orateur et apparitions

```markdown
<!-- Ce commentaire est une note de l'orateur. -->

* Ce point apparaît au clic
* puis celui-ci
```

* Un commentaire qui n'est pas une directive devient une **note**
* Une liste à `*` apparaît **point par point** (présentation HTML)
* Notes et apparitions : mode présentateur de l'export HTML

<p class="source">Documentation : <a href="https://marpit.marp.app/fragmented-list">marpit.marp.app/fragmented-list</a></p>

<!--
Voici une note de l'orateur : visible dans le mode présentateur de l'export
HTML et dans les notes PPTX, jamais sur la diapositive.
-->

---

<!-- _class: chapter -->
<!-- _paginate: hold -->

###### 03

# Les mises en page **du socle commun**

## Une classe par diapositive

---

<!-- _class: columns -->

## Dix classes, communes à tous les thèmes

<div class="col">

- `title` : couverture
- `chapter` : intercalaire de partie
- `end` : clôture
- `aside` : colonne étroite à gauche
- `columns` : deux colonnes

</div>
<div class="col">

- `center` : message ou chiffre clé
- `accent` : mise en avant claire
- `invert` : mise en avant sombre
- `full` : image pleine page
- *(aucune)* : contenu standard

</div>

---

## `title` et `chapter`

```markdown
<!-- _class: title -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

###### formation
# Prendre en main<br>**marp-themes**
## Des présentations écrites en Markdown…
github.com/mborne/marp-themes
```

`###### surtitre` ou numéro de partie, `# titre` avec une **fin en gras**, `## sous-titre`, puis date, lieu, auteur·ices.

---

<!-- _class: aside -->

> La colonne de gauche
> est le premier
> bloc de citation
> de la diapositive

## `aside`

### Une colonne étroite pour un sommaire ou des accroches

```markdown
<!-- _class: aside -->

> La colonne de gauche
> est le premier
> bloc de citation

## `aside`
```

---

<!-- _class: columns -->

## `columns`

<div class="col">

```markdown
<!-- _class: columns -->

## `columns`

<div class="col">

…colonne de gauche…

</div>
<div class="col">

…colonne de droite…

</div>
```

</div>
<div class="col">

- Deux blocs `<div class="col">`
- Lignes vides **autour du Markdown** dans chaque bloc
- Requiert `--html`
- Le titre occupe toute la largeur

</div>

---

<!-- _class: center -->

<div class="figure">10</div>

### classes de mise en page, communes à tous les thèmes

<p class="small"><code>&lt;!-- _class: center --&gt;</code> puis <code>&lt;div class="figure"&gt;10&lt;/div&gt;</code> et une légende <code>###</code></p>

---

<!-- _class: accent -->

## `accent` : mettre en avant

- Un aplat clair pour **un message clé**
- Un titre et une liste courte, ou une citation `>`
- `<!-- _class: accent -->`

---

<!-- _class: invert -->

> Écrire le fond, laisser le thème gérer la forme.

`invert` : un aplat sombre, pour une citation `>` ou une liste courte

---

<!-- _class: full -->
<!-- _footer: "" -->

![bg contain](assets/chaine-marp.svg)

<!--
Classe full : image pleine page, sans habillage ni pagination.
Markdown : la directive « _class: full » puis ![bg](image.jpg)
-->

---

## Classes utilitaires (avec `--html`)

| Classe     | Usage                                               |
| ---------- | --------------------------------------------------- |
| `.primary` | texte dans <span class="primary">la couleur principale</span> |
| `.small`   | <span class="small">texte plus petit</span>         |
| `.figure`  | chiffre clé (voir la classe `center`)               |
| `.source`  | mention de source en bas de diapositive             |

Chaque thème peut ajouter ses propres classes : voir son README.

<p class="source">Source : <code>&lt;p class="source"&gt;…&lt;/p&gt;</code></p>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->

###### 04

# Aller **plus loin**

## Personnaliser et contribuer

---

## Personnaliser un thème dans un deck

```html
<style>
section {
  --primary: #14532d;
  --accent: #16a34a;
  --cover-bg: #14532d;
}
</style>
```

- Les couleurs, polices et marges sont des **variables CSS** du socle
- Liste complète : `themes/_shared/layout.css`
- `<style scoped>` limite le style à une seule diapositive

<p class="source">Documentation : <a href="https://marpit.marp.app/theme-css">marpit.marp.app/theme-css</a></p>

---

<!-- _class: aside -->

> Documentation Marp
> README des thèmes
> Issues du dépôt

## Ressources

- [marp.app](https://marp.app/) : [Marp CLI](https://github.com/marp-team/marp-cli), [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode)
- [marpit.marp.app](https://marpit.marp.app/) : [directives](https://marpit.marp.app/directives), [images](https://marpit.marp.app/image-syntax), [thèmes](https://marpit.marp.app/theme-css)
- [github.com/mborne/marp-themes](https://github.com/mborne/marp-themes) : README de chaque thème, [issues](https://github.com/mborne/marp-themes/issues) pour signaler un problème ou proposer un thème

---

<!-- _class: end -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

# **À vous de jouer**

Copier ce fichier, changer `theme:`, écrire.

[github.com/mborne/marp-themes](https://github.com/mborne/marp-themes)
