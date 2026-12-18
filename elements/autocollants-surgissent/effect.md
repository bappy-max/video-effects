---
slug: autocollants-surgissent
nom: Autocollants qui surgissent
categorie: Annotations
tags: autocollants, stickers, étoiles, cœurs, étoiles de mer, décoration, pop, mignon, accent, mot
description: Des étoiles, des cœurs ou des étoiles de mer surgissent un par un autour d'un mot, puis frétillent par petits à-coups.
duree: 45
fps: 30
loopable: non
largeur: 820
hauteur: 440
mode: component-owned-sequence
fond_apercu: #6d7f99
image_affiche: 25
sons: son-pop, son-plink
---

# Autocollants qui surgissent

Autour d'un mot posé au centre de la boîte, de petits autocollants apparaissent l'un après l'autre avec un rebond : étoiles (la première à carreaux, comme du tissu vichy), cœurs ou étoiles de mer, avec un contour et une ombre. Ils frétillent ensuite par à-coups, comme une animation image par image.

## Quand l'utiliser

- Décorer un mot important d'une phrase : un prénom, « bravo », « offert ».
- Les cœurs autour d'un compteur d'abonnés ou d'un message reçu ; les étoiles de mer pour un plan de vacances.
- Placer la boîte pour que le mot soit en son centre ; l'agrandir avec `width` et `height` pour écarter les autocollants.
- À éviter : plus de 5 autocollants autour d'un petit mot (ça devient chargé) ; des autocollants sur le texte lui-même.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `forme` | `"etoiles"` / `"coeurs"` / `"etoiles-de-mer"` | `"etoiles"` | Forme des autocollants |
| `couleurs` | texte | `"#f4a6c0, #f5c518, #6aa8f0"` | Couleurs, séparées par des virgules ; elles tournent d'un autocollant à l'autre |
| `contour` | couleur | `"#b0304f"` | Couleur du contour |
| `carreaux` | oui/non | `true` | Premier autocollant à carreaux |
| `nombre` | nombre entier | `3` | Nombre d'autocollants (1 à 8) |
| `taille` | nombre | `150` | Taille moyenne d'un autocollant en pixels |
| `imagesEntre` | nombre entier | `5` | Images entre l'arrivée de deux autocollants |
| `fretillement` | oui/non | `true` | Faire frétiller les autocollants une fois posés |
| `graine` | texte | `"autocollants"` | Changer ce mot change les tailles et les inclinaisons |

## Durée

45 images, soit 1,5 s à 30 images par seconde : un autocollant arrive toutes les 5 images avec un rebond d'environ 10 images, puis ils frétillent jusqu'à la fin et disparaissent avec l'effet. Si on raccourcit l'effet, ils arrivent plus vite.

Loopable : non (les autocollants arrivent une fois).

## Exemple d'appel

```tsx
import { AutocollantsSurgissent } from "./autocollants-surgissent.element";

<AutocollantsSurgissent from={30} durationInFrames={45} forme="coeurs" couleurs="#e8384f, #f06ab0, #3b7be0" style={{ position: "absolute", left: 130, top: 200 }} />
```
