---
slug: son-pop-back
nom: Pop qui repart
categorie: Sons
tags: son, bruitage, sfx, interface, repart
description: Bruitage : pop qui se retire, fin en disparition.
duree: 30
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c9d8f0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/pop-back.mp3
---

# Pop qui repart

Pop qui se retire, fin en disparition. Son repris du pack video-agent-skills, sous licence MIT (texte de la licence : `medias/sons/LICENSE-video-agent-skills`). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Retour d'une interface, fin en disparition.
- Placement : le moment fort tombe 2 images après le début du son ; démarrer l'effet 2 images avant l'action (`from={action - 2}`).
- **Médias** : l'installation copie le fichier son dans `public/son-pop-back/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.37` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

30 images, soit 1 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPopBack } from "./son-pop-back.element";

// L'action a lieu à l'image 120 : le son démarre 2 images plus tôt.
<SonPopBack from={120 - 2} durationInFrames={30} sonUrl={staticFile("son-pop-back/pop-back.mp3")} />
```
