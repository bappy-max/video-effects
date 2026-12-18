---
slug: arret-sur-image-craie
nom: Arrêt sur image et contour à la craie
categorie: Vidéo
tags: arrêt sur image, freeze, figer, détourage, contour, craie, autocollant, sticker, présentation, noir et blanc
description: La vidéo se fige, le fond passe en noir et blanc et le sujet détouré reste en couleur, entouré d'un trait de craie blanche.
duree: 75
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 45
dependances: @remotion/media
medias: videoUrl=exemple-personne.mp4, sujetUrl=exemple-personne-detouree.png
sons: son-photo
---

# Arrêt sur image et contour à la craie

La vidéo joue, puis se fige d'un coup : le décor passe en noir et blanc, la personne reste en couleur et un épais contour blanc, irrégulier et granuleux comme une craie, apparaît autour d'elle. Le trait vibre légèrement, comme un dessin animé image par image.

## Quand l'utiliser

- Présenter quelqu'un au début d'une vidéo (« Voici Julie… ») : on fige, on détache la personne, on pose son nom par-dessus.
- Marquer un moment clé d'une séquence : le geste, l'objet, la réaction qu'on veut faire remarquer.
- **Médias** : l'installation fournit une vidéo et un sujet détouré d'exemple (`public/arret-sur-image-craie/`) ; les remplacer dans les réglages `videoUrl` et `sujetUrl`. Pour fabriquer le sujet : extraire l'image figée de sa vidéo (`ffmpeg -ss <secondes> -i ma-video.mp4 -frames:v 1 arret.png`, où les secondes = début de l'effet dans la vidéo + `imageArret` ÷ 30), la détourer avec un outil qui **garde la taille de l'image** (remove.bg, CapCut, Canva, Photoshop), et l'enregistrer en PNG transparent. L'outil « Copier le sujet » de l'iPhone recadre l'image : il ne convient pas tel quel.
- À éviter : un sujet qui sort du cadre sur plusieurs bords (le contour s'arrête au bord) ; un fond déjà en noir et blanc (régler `fondNoirEtBlanc` à `false`) ; un PNG d'un autre cadrage que la vidéo, il serait décalé.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo qui joue puis se fige |
| `sujetUrl` | photo | aucun (exemple fourni à l'installation) | Le sujet détouré de l'image figée, en PNG transparent, au même cadrage que la vidéo |
| `imageArret` | nombre entier | `20` | Image de l'effet où la vidéo se fige |
| `couleurCraie` | couleur | `"#ffffff"` | Couleur du contour |
| `epaisseur` | nombre | `18` | Épaisseur du contour en pixels |
| `fondNoirEtBlanc` | oui/non | `true` | Passer le décor en noir et blanc pendant l'arrêt |
| `tremblement` | oui/non | `true` | Faire vibrer le trait de craie (il change de forme toutes les 3 images) |

## Durée

75 images, soit 2,5 s à 30 images par seconde : la vidéo joue pendant 20 images, se fige, le contour apparaît en 4 images, puis l'image reste figée jusqu'à la fin. Si on rallonge l'effet, l'arrêt dure plus longtemps ; si on le raccourcit en dessous de `imageArret`, l'arrêt arrive sur la dernière image.

Loopable : non (la vidéo se fige une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { ArretSurImageCraie } from "./arret-sur-image-craie.element";

<ArretSurImageCraie
  from={0}
  durationInFrames={75}
  videoUrl={staticFile("ma-video.mp4")}
  sujetUrl={staticFile("mon-sujet-detoure.png")}
  imageArret={20}
/>
```
