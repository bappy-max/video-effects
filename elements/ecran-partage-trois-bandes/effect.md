---
slug: ecran-partage-trois-bandes
nom: Écran partagé en trois bandes
categorie: Vidéo
tags: écran partagé, split screen, trois vidéos, bandes, mosaïque, montage, plusieurs plans, comparaison
description: Trois vidéos empilées en bandes horizontales, qui glissent l'une après l'autre depuis les côtés.
duree: 90
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 45
dependances: @remotion/media
medias: video1Url=exemple-video-1.mp4, video2Url=exemple-personne.mp4, video3Url=exemple-video-3.mp4
sons: son-whoosh
---

# Écran partagé en trois bandes

L'écran est coupé en trois bandes horizontales de même hauteur, chacune avec sa vidéo recadrée. Les bandes arrivent l'une après l'autre en glissant, alternativement depuis la gauche et la droite, puis les trois vidéos jouent ensemble.

## Quand l'utiliser

- Montrer trois moments d'une même idée d'un coup : trois lieux, trois étapes, trois logements.
- Accélérer un passage où la voix énumère (« elle voyage, elle filme, elle rencontre… »).
- **Médias** : l'installation fournit trois vidéos d'exemple (`public/ecran-partage-trois-bandes/`) ; les remplacer dans `video1Url` (haut), `video2Url` (milieu) et `video3Url` (bas). Chaque bande est très large et peu haute : choisir des plans dont le sujet est au centre de l'image.
- À éviter : des vidéos dont le sujet est en haut ou en bas de l'image (il est coupé) ; du texte important dans les vidéos.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `video1Url` | vidéo | aucun (exemple fourni à l'installation) | La vidéo de la bande du haut |
| `video2Url` | vidéo | aucun (exemple fourni à l'installation) | La vidéo de la bande du milieu |
| `video3Url` | vidéo | aucun (exemple fourni à l'installation) | La vidéo de la bande du bas |
| `entree` | `"glissee"` / `"directe"` | `"glissee"` | Bandes qui glissent l'une après l'autre, ou présentes d'emblée |
| `decalageEntree` | nombre entier | `4` | Images entre l'arrivée de deux bandes (entrée glissée) |
| `espace` | nombre | `0` | Espace entre les bandes en pixels |
| `couleurEspace` | couleur | `"#ffffff"` | Couleur de l'espace entre les bandes |

## Durée

90 images, soit 3 s à 30 images par seconde : chaque bande glisse en 8 images, la suivante part 4 images plus tard ; les trois bandes sont en place à l'image 16, puis jouent jusqu'à la fin et disparaissent avec l'effet. Si on rallonge l'effet, les vidéos plus courtes repartent du début.

Loopable : non (les bandes entrent une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { EcranPartageTroisBandes } from "./ecran-partage-trois-bandes.element";

<EcranPartageTroisBandes
  from={0}
  durationInFrames={90}
  video1Url={staticFile("plan-1.mp4")}
  video2Url={staticFile("plan-2.mp4")}
  video3Url={staticFile("plan-3.mp4")}
/>
```
