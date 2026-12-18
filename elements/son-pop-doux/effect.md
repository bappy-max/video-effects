---
slug: son-pop-doux
nom: Pop doux
categorie: Sons
tags: son, bruitage, sfx, interface, doux
description: Bruitage : petit « po-pop » d'interface, doux et satisfaisant.
duree: 11
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c9d8f0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/pop-doux.mp3
---

# Pop doux

Petit « po-pop » d'interface, doux et satisfaisant. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une bulle, une carte ou une pastille qui s'ouvre, une coche validée.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-pop-doux/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.02` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

11 images, soit 0,37 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPopDoux } from "./son-pop-doux.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonPopDoux from={120 - 1} durationInFrames={11} sonUrl={staticFile("son-pop-doux/pop-doux.mp3")} />
```
