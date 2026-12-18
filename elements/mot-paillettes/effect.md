---
slug: mot-paillettes
nom: Mot qui apparaît dans des paillettes
categorie: Textes
tags: paillettes, étincelles, scintillement, magie, rêve, apparition, mot, brillant, flash
description: Un flash blanc, une gerbe de paillettes qui s'éteint, et le mot sort du flou à sa place.
duree: 45
fps: 30
loopable: non
largeur: 900
hauteur: 260
mode: component-owned-sequence
fond_apercu: #4a5b78
image_affiche: 6
dependances: @remotion/google-fonts
sons: son-chime
---

# Mot qui apparaît dans des paillettes

Un éclat de lumière blanche, puis des dizaines de petites étincelles à quatre branches scintillent sur l'emplacement du mot, s'écartent et s'éteignent pendant que le mot sort du flou, comme par magie.

## Quand l'utiliser

- Un mot qui fait rêver ou qui doit briller : « rêve », « offert », « enfin », « gagné ».
- Une révélation : un prix, un résultat, le nom d'une offre.
- À éviter : sur un fond très clair, le flash et les paillettes blanches ne se voient pas (changer `couleurEclat`) ; un mot de plus de 8 lettres à la taille par défaut.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"rêve"` | Le mot qui apparaît |
| `couleur` | couleur | `"#f8d77a"` | Couleur du mot |
| `couleurEclat` | couleur | `"#ffffff"` | Couleur des paillettes et du flash |
| `taillePolice` | nombre | `120` | Taille du mot en pixels |
| `nombre` | nombre entier | `40` | Nombre de paillettes |
| `dureeEclat` | nombre entier | `22` | Images pour que les paillettes s'éteignent |
| `graine` | texte | `"paillettes"` | Changer ce mot change la place des paillettes |

## Durée

45 images, soit 1,5 s à 30 images par seconde : le flash dure 4 images, le mot est net à l'image 8, les paillettes s'éteignent en 22 images, puis le mot reste jusqu'à la fin. Si on raccourcit l'effet, l'éclat se raccourcit aussi.

Loopable : non (le mot apparaît une fois).

## Exemple d'appel

```tsx
import { MotPaillettes } from "./mot-paillettes.element";

<MotPaillettes from={30} durationInFrames={45} texte="offert" />
```
