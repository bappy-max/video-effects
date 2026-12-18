---
slug: liste-cochee
nom: Liste qui se coche
categorie: Textes
tags: liste, checklist, coche, cocher, case, étapes, tâches, à faire, validé, points
description: Une liste dont les lignes arrivent une à une et se cochent en vert au fur et à mesure.
duree: 90
fps: 30
loopable: non
largeur: 900
hauteur: 520
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 75
dependances: @remotion/google-fonts
sons: son-pop-doux, son-plink
---

# Liste qui se coche

Les lignes d'une liste glissent depuis la gauche l'une après l'autre ; dès qu'une ligne est posée, sa case se remplit de vert et une coche blanche s'y dessine. Toute la liste s'efface en fondu à la fin.

## Quand l'utiliser

- Énumérer les étapes ou les pièces d'un dossier au rythme de la voix : « état des lieux, dépôt de garantie, assurance ».
- Montrer ce qui est réglé, une case après l'autre, pour un effet « tout est fait ».
- Caler `imagesParElement` sur le débit de la voix : une ligne toutes les 20 images, c'est une ligne toutes les deux tiers de seconde.
- À éviter : plus de 5 lignes, ou une ligne de plus de 22 caractères à la taille par défaut (elle dépasse la boîte de 900 px) ; réduire `taillePolice` ou élargir la boîte si besoin.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `elements` | texte | `"État des lieux \| Dépôt de garantie \| Assurance habitation"` | Les lignes de la liste, séparées par « \| » |
| `imagesParElement` | nombre entier | `20` | Images entre l'arrivée de deux lignes |
| `couleurTexte` | couleur | `"#1f1f1f"` | Couleur du texte |
| `couleurCase` | couleur | `"#1f1f1f"` | Couleur du contour des cases vides |
| `couleurCoche` | couleur | `"#2f9e6e"` | Couleur des cases cochées |
| `taillePolice` | nombre | `64` | Taille du texte en pixels |

## Durée

90 images, soit 3 s à 30 images par seconde : une nouvelle ligne arrive toutes les 20 images (entrée en 8 images, puis coche en 8 images), la liste reste affichée, puis s'efface sur les 8 dernières images. Si on raccourcit l'effet, les lignes arrivent plus vite pour être toutes cochées avant le fondu ; si on le rallonge, la liste complète reste affichée plus longtemps.

Loopable : non (la liste se construit une fois).

## Exemple d'appel

```tsx
import { ListeCochee } from "./liste-cochee.element";

<ListeCochee from={30} durationInFrames={90} elements="Bail signé | Caution versée | Clés remises" />
```
