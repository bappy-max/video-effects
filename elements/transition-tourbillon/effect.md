---
slug: transition-tourbillon
nom: Transition tourbillon flou
categorie: Transitions
tags: transition, tourbillon, rotation, flou, flou de mouvement, whip, dynamique, enchaînement, deux vidéos
description: La première vidéo tourne, grossit et se brouille de plus en plus vite, puis la seconde arrive en finissant le tour et redevient nette.
duree: 45
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 24
dependances: @remotion/media
medias: videoAUrl=exemple-video-1.mp4, videoBUrl=exemple-personne.mp4
sons: son-whoosh-doux
---

# Transition tourbillon flou

La première vidéo se met à tourner et à grossir en accélérant, de plus en plus floue ; au plus fort du mouvement, on passe à la seconde vidéo, qui finit le tour en ralentissant et redevient nette. On dirait un mouvement de caméra rapide.

## Quand l'utiliser

- Enchaîner deux plans filmés au téléphone avec de l'énergie, au rythme de la voix.
- Passer d'un lieu à un autre, d'un « avant » à un « après ».
- **Médias** : l'installation fournit deux vidéos d'exemple (`public/transition-tourbillon/`) ; les remplacer dans `videoAUrl` (avant) et `videoBUrl` (après).
- À éviter : plus d'une transition de ce genre toutes les 5 secondes ; un texte important à l'écran pendant la transition (il est flou).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoAUrl` | vidéo | aucun (exemple fourni à l'installation) | La première vidéo |
| `videoBUrl` | vidéo | aucun (exemple fourni à l'installation) | La seconde vidéo, qui démarre à son début au moment de la coupe |
| `attente` | nombre entier | `20` | Images de la première vidéo avant la transition |
| `duree` | nombre entier | `10` | Images de la transition (la coupe tombe au milieu) |
| `angle` | nombre | `30` | Angle du tourbillon en degrés (négatif : dans l'autre sens) |
| `flou` | nombre | `24` | Flou maximal en pixels |

## Durée

45 images, soit 1,5 s à 30 images par seconde : la première vidéo joue 20 images, la transition dure 10 images (coupe à l'image 25), puis la seconde vidéo continue nette jusqu'à la fin. Si on raccourcit l'effet, l'attente diminue d'abord ; si on le rallonge, la seconde vidéo dure plus longtemps.

Loopable : non (une seule transition).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { TransitionTourbillon } from "./transition-tourbillon.element";

<TransitionTourbillon from={0} durationInFrames={45} videoAUrl={staticFile("plan-1.mp4")} videoBUrl={staticFile("plan-2.mp4")} />
```
