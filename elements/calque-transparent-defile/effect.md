---
slug: calque-transparent-defile
nom: Calque transparent qui défile
categorie: Vidéo
tags: double exposition, transparence, superposition, calque, défilement, scroll, fil, écran, fondu, ambiance
description: Une seconde vidéo à demi transparente glisse vers le haut par-dessus la première, comme un écran qu'on fait défiler.
duree: 90
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 45
dependances: @remotion/media
medias: videoUrl=exemple-personne.mp4, calqueUrl=exemple-fil-defilant.mp4
sons: son-swipe-papier
---

# Calque transparent qui défile

La vidéo principale joue normalement ; par-dessus, une seconde vidéo apparaît en fondu, à moitié transparente, et monte lentement comme un écran de téléphone que l'on fait défiler. On voit les deux images à la fois, puis le calque s'efface.

## Quand l'utiliser

- Montrer ce qu'une personne regarde ou fait défiler (un fil de vidéos, des annonces, des messages) sans quitter son image.
- Évoquer un souvenir, une idée, un rêve par-dessus une scène calme.
- Le calque marche le mieux avec une vidéo très contrastée et de gros textes (une capture d'écran filmée, par exemple).
- **Médias** : l'installation fournit deux vidéos d'exemple (`public/calque-transparent-defile/`) ; les remplacer dans les réglages `videoUrl` (dessous) et `calqueUrl` (dessus).
- À éviter : deux vidéos chargées et sombres, l'image devient illisible ; un texte important posé par-dessus.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo du dessous |
| `calqueUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo posée par-dessus, en transparence |
| `opacite` | nombre | `0.5` | Opacité du calque, de 0 (invisible) à 1 (opaque) |
| `glissement` | nombre | `160` | Distance en pixels dont le calque monte pendant l'effet (0 : immobile) |
| `dureeFondu` | nombre entier | `6` | Images du fondu d'entrée et de sortie du calque |

## Durée

90 images, soit 3 s à 30 images par seconde : le calque apparaît en 6 images, reste en glissant doucement, puis s'efface sur les 6 dernières images. La vidéo du dessous reste visible du début à la fin. Si on raccourcit l'effet, les fondus se raccourcissent aussi ; si on le rallonge, le calque monte plus lentement.

Loopable : non (le calque entre et sort une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { CalqueTransparentDefile } from "./calque-transparent-defile.element";

<CalqueTransparentDefile
  from={0}
  durationInFrames={90}
  videoUrl={staticFile("ma-video.mp4")}
  calqueUrl={staticFile("mon-ecran.mp4")}
  opacite={0.5}
/>
```
