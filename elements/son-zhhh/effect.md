---
slug: son-zhhh
nom: Souffle zhhh
categorie: Sons
tags: son, bruitage, sfx, transition, souffle, zhhh
description: Bruitage : souffle de transition « zhhh ».
duree: 35
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #bfe3ea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/zhhh.mp3
---

# Souffle zhhh

Souffle de transition « zhhh ». Son repris du pack video-agent-skills, sous licence MIT (texte de la licence : `medias/sons/LICENSE-video-agent-skills`). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Passage accroche → contenu.
- Placement : le moment fort tombe 23 images après le début du son ; démarrer l'effet 23 images avant l'action (`from={action - 23}`).
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-zhhh/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.79` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

35 images, soit 1,17 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonZhhh } from "./son-zhhh.element";

// L'action a lieu à l'image 120 : le son démarre 23 images plus tôt.
<SonZhhh from={120 - 23} durationInFrames={35} sonUrl={staticFile("son-zhhh/zhhh.mp3")} />
```
