---
slug: titre-geant-plein-ecran
nom: Titre géant plein écran
categorie: Textes
tags: titre, géant, plein écran, gros texte, chiffre, impact, lignes, empilé, affiche, accroche
description: Un titre en lettres énormes dont chaque ligne est étirée pour occuper toute la largeur de l'écran, les lignes tombant une à une.
duree: 60
fps: 30
loopable: non
largeur: 1000
hauteur: 920
mode: component-owned-sequence
fond_apercu: #6b4a3a
image_affiche: 30
dependances: @remotion/google-fonts
sons: son-impact, son-boom
---

# Titre géant plein écran

Un titre très gras, une ligne par mot, apparaît ligne après ligne ; chaque ligne est étirée pour remplir exactement toute la largeur, quel que soit le nombre de lettres. Le résultat ressemble à une affiche qui couvre la vidéo.

## Quand l'utiliser

- Une accroche ou un chiffre qui doit frapper : « 365 / JOURS / DE / VIDÉOS », « 0 € / DE / FRAIS ».
- Par-dessus une vidéo, pour un moment fort, avec une petite photo posée devant (« Vidéo dans une carte arrondie »).
- À éviter : plus de 5 lignes (la boîte dépasse l'écran ; réduire `hauteurLigne`) ; une ligne de plus de 10 lettres, trop écrasée ; un texte long.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"365 \| JOURS \| DE \| VIDÉOS"` | Les lignes du titre, séparées par « \| » |
| `couleur` | couleur | `"#f8d77a"` | Couleur du titre |
| `hauteurLigne` | nombre | `230` | Hauteur de chaque ligne en pixels |
| `imagesParLigne` | nombre entier | `4` | Images entre deux lignes (0 : tout d'un coup) |
| `ombre` | oui/non | `true` | Ombre douce sous le titre |

## Durée

60 images, soit 2 s à 30 images par seconde : une ligne tombe toutes les 4 images, les 4 lignes sont là à l'image 12, puis le titre reste jusqu'à la fin. Si on raccourcit l'effet, les lignes tombent plus vite.

Loopable : non (le titre se construit une fois).

## Exemple d'appel

```tsx
import { TitreGeantPleinEcran } from "./titre-geant-plein-ecran.element";

<TitreGeantPleinEcran from={30} durationInFrames={60} texte="0 € | DE | FRAIS" style={{ position: "absolute", left: 40, top: 300 }} />
```
