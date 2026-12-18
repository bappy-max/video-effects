---
slug: video-carte-arrondie
nom: Vidéo dans une carte arrondie
categorie: Vidéo
tags: vidéo, carte, cadre, coins arrondis, vignette, image dans l'image, fond uni, reel, tiktok
description: Une vidéo posée dans une carte aux coins arrondis, à placer sur un fond uni entre deux lignes de texte.
duree: 90
fps: 30
loopable: non
largeur: 720
hauteur: 560
mode: component-owned-sequence
fond_apercu: #4c010e
image_affiche: 45
dependances: @remotion/media
medias: videoUrl=exemple-video-1.mp4
sons: son-whoosh-doux
---

# Vidéo dans une carte arrondie

Une vidéo réduite, cadrée dans une carte aux coins arrondis, posée sur l'écran comme une vignette. Elle occupe toute la carte (recadrage automatique, sans bandes noires).

## Quand l'utiliser

- Sur un fond uni, entre deux lignes de texte : « Elle n'a » / la vidéo / « rien de tout ça… » (à combiner avec « Texte qui s'empile mot à mot » ou « Mot fort et annotation manuscrite »).
- Illustrer une phrase avec une courte séquence (un geste, un lieu, une réaction) sans quitter le carton de texte.
- **Médias** : l'installation fournit une vidéo d'exemple (`public/video-carte-arrondie/exemple-video-1.mp4`) ; la remplacer par sa propre vidéo dans le réglage `videoUrl`.
- À éviter : une vidéo dont le sujet est au bord de l'image (le recadrage peut le couper) ; plusieurs cartes vidéo en même temps, l'œil ne sait plus où regarder.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo à afficher : `staticFile("ma-video.mp4")` ou une adresse https |
| `rayon` | nombre | `56` | Arrondi des coins en pixels |
| `couperDebut` | nombre entier | `0` | Images à couper au début de la vidéo, pour commencer au bon moment |
| `son` | oui/non | `false` | Garder le son de la vidéo |
| `boucle` | oui/non | `true` | Rejouer la vidéo si elle est plus courte que l'effet |

Pour changer la taille ou le format de la carte, modifier la boîte (`width` et `height` du style) : la vidéo se recadre toute seule.

## Durée

90 images, soit 3 s à 30 images par seconde, mais l'effet dure ce qu'on veut : la carte apparaît d'un coup, sans animation, au début de l'effet et disparaît à la fin, comme un cut.

Loopable : non (la vidéo continue d'avancer ; avec `boucle`, elle repart du début à sa fin).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { VideoCarteArrondie } from "./video-carte-arrondie.element";

<VideoCarteArrondie
  from={30}
  durationInFrames={90}
  videoUrl={staticFile("ma-video.mp4")}
/>
```
