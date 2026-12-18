---
slug: son-froisse
nom: Papier qu'on froisse
categorie: Sons
tags: son, bruitage, sfx, négatif, poubelle, jeté, refus, rejet, papier, froisse
description: Bruitage : papier qu'on froisse en boule, stylisé.
duree: 54
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #f0c4c0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/froisse.mp3
---

# Papier qu'on froisse

Papier qu'on froisse en boule, stylisé. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un dossier refusé, un document à la poubelle, une erreur qu'on jette.
- Placement : le moment fort tombe 2 images après le début du son ; démarrer l'effet 2 images avant l'action (`from={action - 2}`).
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-froisse/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.2` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

54 images, soit 1,8 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonFroisse } from "./son-froisse.element";

// L'action a lieu à l'image 120 : le son démarre 2 images plus tôt.
<SonFroisse from={120 - 2} durationInFrames={54} sonUrl={staticFile("son-froisse/froisse.mp3")} />
```
