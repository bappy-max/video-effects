---
slug: telephone-video
nom: Téléphone avec une vidéo dans l'écran
categorie: Vidéo
tags: téléphone, smartphone, maquette, mockup, écran, vidéo, écran verrouillé, heure, application, story
description: Un téléphone générique surgit, montre d'abord un écran verrouillé avec l'heure, puis la vidéo s'affiche dans son écran.
duree: 75
fps: 30
loopable: non
largeur: 420
hauteur: 860
mode: component-owned-sequence
fond_apercu: #a9c6f0
image_affiche: 50
dependances: @remotion/media, @remotion/google-fonts
medias: videoUrl=exemple-personne.mp4
sons: son-clic-doux
---

# Téléphone avec une vidéo dans l'écran

Un téléphone noir générique, aux coins très arrondis, surgit avec un petit rebond. Son écran verrouillé affiche une date et une grande heure sur un dégradé de coucher de soleil, puis la vidéo prend sa place dans l'écran. Il ne reprend la forme ni le logo d'aucune marque.

## Quand l'utiliser

- Montrer une vidéo « vue sur le téléphone » : une story, un message vidéo, un appel, une démonstration d'application.
- Sur un fond uni ou « Fond papier froissé », avec un mot au-dessus et en dessous.
- **Médias** : l'installation fournit une vidéo d'exemple (`public/telephone-video/exemple-personne.mp4`) ; la remplacer dans le réglage `videoUrl`. Une vidéo verticale (9:16) remplit l'écran sans recadrage gênant.
- À éviter : une vidéo horizontale, très recadrée ; un texte important dans la vidéo, il devient minuscule.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo qui s'affiche dans l'écran |
| `heure` | texte | `"12:12"` | Heure de l'écran verrouillé |
| `date` | texte | `"Vendredi 21 juin"` | Date de l'écran verrouillé |
| `imageVideo` | nombre entier | `20` | Image où la vidéo remplace l'écran verrouillé (0 : vidéo tout de suite) |
| `couleurCoque` | couleur | `"#121212"` | Couleur du téléphone |
| `couleurEcranHaut` | couleur | `"#f3b27a"` | Couleur du haut de l'écran verrouillé |
| `couleurEcranBas` | couleur | `"#4a2c3d"` | Couleur du bas de l'écran verrouillé |

## Durée

75 images, soit 2,5 s à 30 images par seconde : le téléphone surgit en 8 images environ, l'écran verrouillé reste jusqu'à l'image 20, puis la vidéo joue depuis son début jusqu'à la fin de l'effet. Si on raccourcit l'effet en dessous de 20 images, la vidéo arrive sur la dernière image.

Loopable : non (la vidéo démarre une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { TelephoneVideo } from "./telephone-video.element";

<TelephoneVideo from={0} durationInFrames={75} videoUrl={staticFile("ma-story.mp4")} heure="08:30" style={{ position: "absolute", left: 330, top: 530 }} />
```
