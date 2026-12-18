---
slug: papier-qui-se-deplie
nom: Papier froissé qui se déplie
categorie: Transitions
tags: transition, papier, froissé, boule, déplier, page blanche, collage, recouvrir, fondu au blanc
description: Une boule de papier froissé arrive, grossit et se déplie jusqu'à recouvrir l'écran d'une page blanche.
duree: 30
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #5f8a6a
image_affiche: 6
sons: son-froisse
---

# Papier froissé qui se déplie

Une petite boule de papier chiffonné, aux bords cassés et pleine de plis, surgit en bas du centre de l'écran, grossit en tournant et s'aplatit : ses plis s'effacent et elle finit par couvrir tout l'écran comme une feuille blanche bien dépliée.

## Quand l'utiliser

- Passer d'une vidéo à un carton blanc (texte, petite photo posée) avec un geste fait main.
- Ouvrir une parenthèse : « pour pouvoir… », « un jour… », sur une page blanche.
- La feuille reste affichée jusqu'à la fin de l'effet : placer le carton suivant par-dessus, ou enchaîner avec « Déchirure verticale qui s'ouvre ».
- À éviter : sur un fond blanc (on ne voit pas la boule arriver) ; une durée de dépliage au-dessus de 15 images, l'effet perd son énergie.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#ffffff"` | Couleur de la feuille |
| `attente` | nombre entier | `0` | Images avant l'arrivée de la boule de papier |
| `dureeDepliage` | nombre entier | `10` | Images pour que la feuille se déplie et couvre l'écran |
| `graine` | texte | `"papier"` | Changer ce mot change la forme de la boule |

## Durée

30 images, soit 1 s à 30 images par seconde : la boule se déplie en 10 images (en accélérant), puis la feuille couvre l'écran jusqu'à la fin. Si on raccourcit l'effet, l'attente diminue d'abord, puis le dépliage ; si on le rallonge, la page blanche dure plus longtemps.

Loopable : non (la feuille se déplie une fois).

## Exemple d'appel

```tsx
import { PapierQuiSeDeplie } from "./papier-qui-se-deplie.element";

<PapierQuiSeDeplie from={90} durationInFrames={30} />
```
