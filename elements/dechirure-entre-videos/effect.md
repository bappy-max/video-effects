---
slug: dechirure-entre-videos
nom: Déchirure entre deux vidéos
categorie: Transitions
tags: transition, papier déchiré, déchirure, collage, morceaux, vieux film, noir et blanc, grain, rayures, deux vidéos
description: La première vidéo se fige, se fend et part en trois morceaux de papier déchiré qui révèlent la seconde, en option façon vieux film.
duree: 60
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 25
dependances: @remotion/media
medias: videoAUrl=exemple-video-2.mp4, videoBUrl=exemple-personne.mp4
sons: son-enveloppe
---

# Déchirure entre deux vidéos

La première vidéo joue, se fige, et deux fissures blanches la traversent ; elle se sépare alors en trois morceaux aux bords de papier blanc, qui s'envolent par à-coups hors de l'écran. Dessous, la seconde vidéo démarre, par défaut en noir et blanc avec du grain, des rayures et des coins sombres de vieille pellicule.

## Quand l'utiliser

- Passer d'une scène à une autre avec un effet « collage » fait main, au moment d'une rupture dans le récit (« sauf que… », « et puis… »).
- Ouvrir un flash-back ou un « avant » : laisser `filmAncien` à `true`.
- Pour une simple transition de couleur sans vidéo, prendre « Transition papier déchiré ».
- **Médias** : l'installation fournit deux vidéos d'exemple (`public/dechirure-entre-videos/`) ; les remplacer dans les réglages `videoAUrl` (celle qui se déchire) et `videoBUrl` (celle qui apparaît).
- À éviter : plusieurs déchirures à la suite, l'effet s'use vite ; `filmAncien` sur une vidéo déjà en noir et blanc.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoAUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo qui se déchire |
| `videoBUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo révélée dessous, qui démarre au moment de la déchirure |
| `attente` | nombre entier | `20` | Images où la première vidéo joue avant de se déchirer |
| `dureeEnvol` | nombre entier | `8` | Images pour que les morceaux sortent de l'écran |
| `imagesParPose` | nombre entier | `2` | Images par pose (2 : mouvement saccadé façon image par image ; 1 : fluide) |
| `couleurBord` | couleur | `"#ffffff"` | Couleur des bords déchirés |
| `filmAncien` | oui/non | `true` | Seconde vidéo en noir et blanc, avec grain, rayures et coins sombres |
| `graine` | texte | `"dechirure"` | Changer ce mot change la forme des déchirures |

## Durée

60 images, soit 2 s à 30 images par seconde : la première vidéo joue 20 images, se fige et se fend pendant 2 images, les morceaux s'envolent en 8 images, puis la seconde vidéo continue seule jusqu'à la fin. Si on raccourcit l'effet, l'attente diminue d'abord, puis l'envol ; si on le rallonge, la seconde vidéo dure plus longtemps.

Loopable : non (la déchirure a lieu une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { DechirureEntreVideos } from "./dechirure-entre-videos.element";

<DechirureEntreVideos
  from={0}
  durationInFrames={60}
  videoAUrl={staticFile("scene-1.mp4")}
  videoBUrl={staticFile("scene-2.mp4")}
  filmAncien={true}
/>
```
