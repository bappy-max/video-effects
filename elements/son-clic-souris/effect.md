---
slug: son-clic-souris
nom: Clic de souris
categorie: Sons
tags: son, bruitage, sfx, interface, clique, cliquer, souris, clic
description: Bruitage : clic de souris sec et réaliste.
duree: 9
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c9d8f0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/clic-souris.mp3
---

# Clic de souris

Clic de souris sec et réaliste. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un curseur qui clique (à caler sur l'enfoncement du curseur).
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-clic-souris/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.42` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

9 images, soit 0,3 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonClicSouris } from "./son-clic-souris.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonClicSouris from={120 - 1} durationInFrames={9} sonUrl={staticFile("son-clic-souris/clic-souris.mp3")} />
```
