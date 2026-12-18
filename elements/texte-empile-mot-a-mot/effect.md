---
slug: texte-empile-mot-a-mot
nom: Texte qui s'empile mot à mot
categorie: Textes
tags: texte, mot à mot, phrase, empilement, manuscrit, citation, accroche, reel, tiktok
description: Une phrase qui se construit mot après mot sur plusieurs lignes, en mêlant lettres grasses et mots manuscrits.
duree: 60
fps: 30
loopable: non
largeur: 900
hauteur: 560
mode: component-owned-sequence
fond_apercu: #4c010e
image_affiche: 50
dependances: @remotion/google-fonts
sons: son-pop
---

# Texte qui s'empile mot à mot

Les mots d'une phrase apparaissent un par un, à leur place définitive, sans que rien ne bouge. Certains mots sont en lettres grasses, d'autres en écriture manuscrite, ce qui donne un texte vivant, comme écrit pendant qu'on le dit.

## Quand l'utiliser

- Une phrase clé dite en voix off, sur un fond uni : chaque mot arrive quand il est prononcé.
- Une accroche ou une chute (« On saura / si c'était / la bonne idée »).
- Ajuster `imagesParMot` au débit de la voix : 6 images (0,2 s) par mot conviennent à un débit rapide.
- À éviter : plus de 4 lignes ou plus de 14 caractères par ligne à la taille par défaut (le texte sort de la boîte de 900 × 560) ; un texte long que le spectateur doit lire d'une traite.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"On saura \| _si_ c'était \| _la bonne_ idée"` | La phrase. `\|` passe à la ligne, les mots entre `_tirets bas_` sont en manuscrit |
| `imagesParMot` | nombre entier | `6` | Images entre l'apparition de deux mots |
| `alignement` | `"gauche"` / `"centre"` | `"gauche"` | Alignement des lignes |
| `couleur` | couleur | `"#f8f181"` | Couleur des mots en gras |
| `couleurManuscrit` | couleur | `"#f8f181"` | Couleur des mots manuscrits |
| `taillePolice` | nombre | `100` | Taille du texte en pixels |

Polices : Rubik grasse et Great Vibes (Google Fonts), chargées par l'effet.

## Durée

60 images, soit 2 s à 30 images par seconde. Avec le texte par défaut (7 mots), le dernier mot arrive à l'image 36, puis la phrase complète reste affichée jusqu'à la fin et disparaît d'un coup avec l'effet. Si on raccourcit l'effet, les mots arrivent plus vite pour être tous là avant la fin.

Loopable : non (la phrase se construit une fois).

## Exemple d'appel

```tsx
import { TexteEmpileMotAMot } from "./texte-empile-mot-a-mot.element";

<TexteEmpileMotAMot
  from={30}
  durationInFrames={60}
  texte="On saura | _si_ c'était | _la bonne_ idée"
  imagesParMot={6}
/>
```
