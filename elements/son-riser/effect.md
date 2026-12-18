---
slug: son-riser
nom: Montée longue
categorie: Sons
tags: son, bruitage, sfx, tension, montée, longue
description: Bruitage : montée de tension de 2,6 s qui grimpe jusqu'au bout.
duree: 77
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/riser.mp3
---

# Montée longue

Montée de tension de 2,6 s qui grimpe jusqu'au bout. Son repris du pack video-agent-skills, sous licence MIT (texte de la licence : `medias/sons/LICENSE-video-agent-skills`). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Montée avant une révélation (finir sur le mot).
- Placement : le moment fort tombe 54 images après le début du son ; démarrer l'effet 54 images avant l'action (`from={action - 54}`).
- **Médias** : l'installation copie le fichier son dans `public/son-riser/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.42` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

77 images, soit 2,57 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonRiser } from "./son-riser.element";

// L'action a lieu à l'image 120 : le son démarre 54 images plus tôt.
<SonRiser from={120 - 54} durationInFrames={77} sonUrl={staticFile("son-riser/riser.mp3")} />
```
