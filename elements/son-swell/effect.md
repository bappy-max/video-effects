---
slug: son-swell
nom: Nappe douce
categorie: Sons
tags: son, bruitage, sfx, positif, nappe, douce
description: Bruitage : nappe chaude qui gonfle puis retombe.
duree: 49
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c8e8d4
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/swell.mp3
---

# Nappe douce

Nappe chaude qui gonfle puis retombe. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un moment d'émotion, une révélation douce (une fois au plus).
- Placement : le moment fort tombe 28 images après le début du son ; démarrer l'effet 28 images avant l'action (`from={action - 28}`).
- **Médias** : l'installation copie le fichier son dans `public/son-swell/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.29` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

49 images, soit 1,63 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonSwell } from "./son-swell.element";

// L'action a lieu à l'image 120 : le son démarre 28 images plus tôt.
<SonSwell from={120 - 28} durationInFrames={49} sonUrl={staticFile("son-swell/swell.mp3")} />
```
