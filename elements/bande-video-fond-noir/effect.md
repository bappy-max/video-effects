---
slug: bande-video-fond-noir
nom: Bande vidéo sur fond noir
categorie: Vidéo
tags: bande, format cinéma, letterbox, panoramique, fond noir, vidéo, cinématographique, texte autour, rideau
description: La vidéo s'ouvre en bande horizontale au milieu d'un écran noir, façon format cinéma, en laissant de la place au texte au-dessus et en dessous.
duree: 90
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 45
dependances: @remotion/media
medias: videoUrl=exemple-personne.mp4
sons: son-whoosh-doux
---

# Bande vidéo sur fond noir

L'écran est noir ; une bande horizontale s'ouvre en son milieu comme un rideau, et la vidéo y joue, recadrée en format panoramique. Le noir au-dessus et en dessous accueille du texte.

## Quand l'utiliser

- Un plan de paysage, de route, de coucher de soleil, avec une phrase au-dessus et un mot en dessous.
- Une fin de vidéo calme (« Tu peux rejoindre les autres »), un moment plus cinéma.
- **Médias** : l'installation fournit une vidéo d'exemple (`public/bande-video-fond-noir/exemple-personne.mp4`) ; la remplacer dans le réglage `videoUrl`. Régler `cadrage` pour choisir la tranche de la vidéo visible dans la bande.
- À éviter : une vidéo dont le sujet occupe toute la hauteur (il est coupé) ; une bande de plus de 1000 px, l'effet cinéma disparaît.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo de la bande |
| `hauteurBande` | nombre | `600` | Hauteur de la bande en pixels |
| `position` | nombre | `0.5` | Place de la bande dans l'écran (0 : en haut ; 1 : en bas) |
| `cadrage` | nombre | `0.4` | Tranche de la vidéo montrée (0 : le haut ; 1 : le bas) |
| `couleurFond` | couleur | `"#000000"` | Couleur autour de la bande |
| `dureeOuverture` | nombre entier | `6` | Images pour que la bande s'ouvre (0 : ouverte d'emblée) |

## Durée

90 images, soit 3 s à 30 images par seconde : la bande s'ouvre en 6 images, puis la vidéo joue jusqu'à la fin ; si la vidéo est plus courte, elle repart du début.

Loopable : non (la bande s'ouvre une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { BandeVideoFondNoir } from "./bande-video-fond-noir.element";

<BandeVideoFondNoir from={0} durationInFrames={90} videoUrl={staticFile("route.mp4")} hauteurBande={520} cadrage={0.6} />
```
