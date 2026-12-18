---
slug: son-swipe-papier
nom: Papier qui balaie
categorie: Sons
tags: son, bruitage, sfx, transition, papier, balaie
description: Bruitage : glissement de papier qui monte puis retombe, pic à 0,42 s.
duree: 23
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #bfe3ea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/swipe-papier.mp3
---

# Papier qui balaie

Glissement de papier qui monte puis retombe, pic à 0,42 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une carte ou un document qui balaie l'écran : démarrer 13 images avant le milieu du mouvement.
- Placement : le moment fort tombe 13 images après le début du son ; démarrer l'effet 13 images avant l'action (`from={action - 13}`).
- **Médias** : l'installation copie le fichier son dans `public/son-swipe-papier/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.81` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

23 images, soit 0,77 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonSwipePapier } from "./son-swipe-papier.element";

// L'action a lieu à l'image 120 : le son démarre 13 images plus tôt.
<SonSwipePapier from={120 - 13} durationInFrames={23} sonUrl={staticFile("son-swipe-papier/swipe-papier.mp3")} />
```
