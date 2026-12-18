---
slug: son-riser-court
nom: Montée courte
categorie: Sons
tags: son, bruitage, sfx, tension, montée, courte
description: Bruitage : montée courte d'1,2 s, souffle et son qui grimpent.
duree: 37
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/riser-court.mp3
---

# Montée courte

Montée courte d'1,2 s, souffle et son qui grimpent. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une montée courte avant une révélation, qui finit sur l'impact (sinon `son-montee`).
- Placement : le moment fort tombe 35 images après le début du son ; démarrer l'effet 35 images avant l'action (`from={action - 35}`).
- **Médias** : l'installation copie le fichier son dans `public/son-riser-court/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.46` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

37 images, soit 1,23 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonRiserCourt } from "./son-riser-court.element";

// L'action a lieu à l'image 120 : le son démarre 35 images plus tôt.
<SonRiserCourt from={120 - 35} durationInFrames={37} sonUrl={staticFile("son-riser-court/riser-court.mp3")} />
```
