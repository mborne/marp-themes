---
name: marp-geodata-paris
description: Produire des présentations Marp (Markdown → HTML/PDF/PPTX) conformes à la charte graphique de Géodata Paris (ex ENSG-Géomatique, école de l'IGN) — thème « geodata-paris » du dépôt mborne/marp-themes (bleu #2b317f, Raleway/Roboto, logo, courbes de niveau, pagination 02/35) et règles d'écriture de la marque. Utiliser dès qu'il faut créer, convertir ou mettre en forme des slides, un support de cours, de soutenance, de colloque ou de séminaire pour Géodata Paris, l'ENSG ou l'IGN avec Marp, même si la charte n'est pas citée explicitement (ex. « fais-moi des slides marp pour mon cours à l'ENSG », « passe ce markdown en présentation Géodata »).
---

# Présentations Marp à la charte Géodata Paris

Cette skill accompagne le thème Marp `geodata-paris` du dépôt
[mborne/marp-themes](https://github.com/mborne/marp-themes) : le thème fait
la mise en forme, la skill apporte les règles de la charte graphique de
Géodata Paris (octobre 2025) à appliquer au contenu.

Avant de rédiger, lire `references/charte.md` si la question porte sur
l'usage du nom, des couleurs ou du logo. Le deck
[`examples/prise-en-main.md`](https://github.com/mborne/marp-themes/blob/main/examples/prise-en-main.md)
du dépôt montre toutes les mises en page (écrit avec `theme: neutral`, il
s'affiche à l'identique avec `theme: geodata-paris`).

## Trouver le thème

La skill ne contient pas de copie du thème. Utiliser le CSS autonome
`geodata-paris.css` (logos, habillages et polices embarqués), dans cet
ordre :

1. **Skill liée depuis un clone du dépôt** : `dist/geodata-paris.css` à la
   racine du clone, soit `<dossier de cette skill>/../../../../dist/geodata-paris.css`.
2. **Projet qui dépend du paquet** :
   `node_modules/@mborne/marp-themes/dist/geodata-paris.css`.
3. **Sinon**, le télécharger depuis un tag du dépôt (jsDelivr) :

   ```bash
   curl -fsSL -o geodata-paris.css \
     https://cdn.jsdelivr.net/gh/mborne/marp-themes@v0.2.0/dist/geodata-paris.css
   ```

Dans la suite, `THEME` désigne le chemin de ce fichier.

## Démarrage

En-tête minimal d'un deck :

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

Rendu (le thème est passé par `--theme-set` ; le deck vient après `--`) :

```bash
npx -y @marp-team/marp-cli@latest --html --theme-set "$THEME" -o deck.html -- deck.md
npx -y @marp-team/marp-cli@latest --html --theme-set "$THEME" -o deck.pdf -- deck.md
npx -y @marp-team/marp-cli@latest --html --theme-set "$THEME" -o deck.pptx -- deck.md
```

- `--html` n'est nécessaire que pour les blocs HTML (`columns`, `.figure`,
  `.source`…). Ajouter `--allow-local-files` si le deck référence des images
  locales en PDF/PPTX.
- Pour VS Code (extension Marp), déclarer le thème dans
  `.vscode/settings.json`, par une copie locale ou par l'URL jsDelivr :
  `"markdown.marp.themes": ["./geodata-paris.css"]`, et
  `"markdown.marp.enableHtml": true`.
- Les polices Raleway, Roboto et Roboto Mono sont embarquées dans le thème :
  aucun accès réseau n'est nécessaire au rendu.
- Si le navigateur n'est pas trouvé : `CHROME_PATH=$(which chromium)`.

## Mises en page (classes)

Appliquer avec `<!-- _class: nom -->` en tête de diapositive. Ces classes
sont communes à tous les thèmes de marp-themes.

| Classe | Rôle | Structure Markdown attendue |
| --- | --- | --- |
| `title` | Couverture, aplat bleu | `###### surtitre` (facultatif), `# Début du titre **fin en gras**`, `## sous-titre` (facultatif), paragraphes = date / lieu / auteur·ices (alignés à droite) |
| *(aucune)* | Contenu standard, fond blanc | `## Titre`, `### chapô` (facultatif), texte, listes, tableaux, code, images |
| `aside` | Contenu + colonne étroite à gauche (accroches, sommaire, fil d'Ariane) | le **premier** blockquote `> …` devient la colonne de gauche, puis `## Titre`… |
| `columns` | Deux colonnes (requiert `--html`) | `## Titre` puis `<div class="col">` … `</div>` ×2 (lignes vides autour du Markdown) |
| `center` | Message ou chiffre clé centré | `<div class="figure">93 %</div>` + `### légende` |
| `chapter` | Intercalaire de partie, aplat bleu | `###### 01` (numéro, en jaune), `# Titre **de partie**`, `## sous-titre` |
| `accent` | Mise en avant sur aplat secondaire sable doré | titre + liste courte, ou citation `>` |
| `invert` | Mise en avant sur aplat secondaire violet foncé | titre + liste courte, ou citation `>` |
| `end` | Clôture, aplat bleu centré | `# **Merci**`, contacts |
| `full` | Image pleine page sans logo ni pagination | `![bg](image.jpg)` |

Directives utiles par diapositive : `<!-- _paginate: skip -->` (couverture,
clôture), `<!-- _paginate: hold -->` (intercalaires non comptés),
`<!-- _footer: "" -->` (masquer le pied de page).

Classes de texte (HTML) :

- Communes à tous les thèmes : `.primary` (bleu de la charte), `.small`,
  `.source` (mention de source en bas de diapo), `.figure` (chiffre clé).
- Propres à `geodata-paris` (accents de la charte, non portables vers un
  autre thème) : `.blue`, `.purple`, `.mauve`, `.orange`, `.magenta`,
  `.brick`, `.raspberry`, `.yellow`.

`<mark>` surligne en jaune pâle (en jaune sur les aplats bleus). Les
couleurs de la charte sont aussi disponibles en variables CSS (`var(--gp-bleu)`,
`var(--gp-violet)`…).

Anciens noms (thème `geodata` de la skill `marp-geodata`) : `titre` →
`title`, `chapitre` → `chapter`, `colonnes` → `columns`, `centre` →
`center`, `sable` → `accent`, `violet` → `invert`, `fin` → `end`, `plein` →
`full`, `.chiffre` → `.figure`, `.petit` → `.small`, `.bleu` → `.blue`,
`.violet` → `.purple`, `.brique` → `.brick`, `.framboise` → `.raspberry`,
`.jaune` → `.yellow`. Convertir un deck existant en conséquence, avec
`theme: geodata-paris`.

## Règles de la charte à appliquer au contenu

1. **Nom** : toujours « Géodata Paris » (jamais GéoData, Geodata, GEODATA,
   GP, GDP), non traduit même en anglais. « Géodata » seul seulement en interne
   après une première mention complète. Corriger les occurrences fautives dans
   le contenu fourni et le signaler.
2. **Titres** : Raleway extra-light avec la partie à mettre en relief en
   **gras** — c'est ce que produit `# Texte léger **texte fort**`. Rester
   court : 2 lignes maximum sur la couverture, 1 ligne pour un titre de
   contenu.
3. **Couleurs** : le bleu `#2b317f` porte la parole officielle (titres,
   aplats). Les accents (violet, orange, magenta…) servent uniquement à mettre
   en exergue, avec parcimonie ; jaune et jaune pâle seulement sur aplat bleu.
   Sable doré (`accent`) et violet foncé (`invert`) sont des aplats
   secondaires : 1 ou 2 diapositives par deck, pas plus. Pour les graphiques,
   utiliser la gamme d'accents de `references/charte.md`.
4. **Logo** : le thème place déjà le bon logo (couleur sur fond clair, blanc
   sur aplat). Ne pas en ajouter un second, ne pas le déformer ni le recolorer.
   Sur une photo en fond, utiliser la classe `full` (pas de logo couleur sur
   photo).
5. **Tutelles** : si la couverture doit mentionner l'IGN et l'Université
   Gustave Eiffel, utiliser leurs logos officiels en blanc, en bas à gauche,
   nettement plus petits que le logo Géodata Paris, avec la mention
   « une école de ». Ces logos ne sont pas fournis par le thème : les demander
   à l'utilisateur·ice plutôt que de les inventer.
6. **Densité** : une idée par diapositive, 3 à 5 puces, phrases courtes. Si
   le contenu déborde, découper en plusieurs diapositives plutôt que réduire
   la police.
7. **Usage** : le thème reproduit l'identité visuelle de Géodata Paris. Il
   est réservé aux présentations faites au nom de Géodata Paris ou avec son
   autorisation ; pour un autre contexte, proposer le thème `neutral`.

## Vérification

Après génération, rendre les diapositives en images et les inspecter :

```bash
npx -y @marp-team/marp-cli@latest --html --theme-set "$THEME" --images png -o /tmp/apercu/deck.png -- deck.md
```

Contrôler : aucun texte qui déborde ou passe sous le logo / la pagination /
le pied de page, titres de couverture sur 2 lignes maximum, nom de la marque
correctement écrit, accents de couleur utilisés avec parcimonie.

## Faire évoluer le thème

Le thème se modifie dans le dépôt marp-themes, pas dans un deck : source
`themes/geodata-paris/geodata-paris.base.css`, socle commun
`themes/_shared/layout.css`, puis `npm run build` (régénère
`dist/geodata-paris.css`, à ne jamais éditer à la main). Le fonctionnement du
dépôt est décrit dans `CODING.md` et les règles de contribution dans
`AGENTS.md`, à la racine du dépôt.
