---
slug: transition-papier-dechire
nom: Transition papier déchiré
categorie: Transitions
tags: transition, papier, déchirure, déchiré, révélation, collage, image par image
description: Une feuille de couleur qui se fissure puis se déchire en trois morceaux qui s'envolent, révélant l'image en dessous.
duree: 30
fps: 30
loopable: non
largeur: plein-cadre
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 19
sons: son-enveloppe, son-whoosh-doux
---

# Transition papier déchiré

Une feuille de couleur unie couvre tout le cadre. Elle se fissure, puis se déchire en trois morceaux aux bords blancs qui s'envolent hors de l'écran par à-coups, façon animation image par image, et révèlent ce qu'il y a dessous.

## Quand l'utiliser

- Passer d'un fond uni (un carton de texte, par exemple) à la séquence suivante : placer l'effet au début de la nouvelle séquence, avec la couleur du fond précédent.
- Révéler une image ou une vidéo de façon plus marquée qu'un simple cut.
- Mettre `attente` à 0 pour que la déchirure commence tout de suite.
- À éviter : entre deux vidéos filmées, la feuille est d'une couleur unie et ne reprend pas l'image précédente ; et plus d'une ou deux fois par vidéo, l'effet perd sa surprise.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#4c010e"` | Couleur de la feuille |
| `couleurBord` | couleur | `"#ffffff"` | Couleur des bords déchirés |
| `attente` | nombre entier | `15` | Images où la feuille reste entière avant de se fissurer |
| `dureeEnvol` | nombre entier | `8` | Images pour que les morceaux sortent de l'écran |
| `imagesParPose` | nombre entier | `2` | Images par pose ; 2 donne le mouvement saccadé, 1 un mouvement fluide |
| `graine` | texte | `"papier"` | Changer ce mot change la forme des déchirures |

## Durée

30 images, soit 1 s à 30 images par seconde : 15 images de feuille entière, 2 images de fissures, 8 images d'envol, puis la feuille a disparu. Si on raccourcit l'effet, l'attente diminue d'abord, puis l'envol accélère.

Loopable : non (la feuille disparaît).

## Exemple d'appel

```tsx
import { TransitionPapierDechire } from "./transition-papier-dechire.element";

<TransitionPapierDechire from={120} durationInFrames={12} couleur="#4c010e" attente={0} />
```
