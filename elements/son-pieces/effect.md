---
slug: son-pieces
nom: Pièces qui tintent
categorie: Sons
tags: son, bruitage, sfx, argent, économie, épargne, trésorerie, pièces, tintent
description: Bruitage : petite poignée de pièces qui tintent en continu (0,2–2,3 s).
duree: 73
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e9d79a
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/pieces.mp3
---

# Pièces qui tintent

Petite poignée de pièces qui tintent en continu (0,2–2,3 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un loyer, un paiement, de l'argent qui s'accumule ; couper à la durée voulue (durée max 0,6 pour un tintement court).
- Placement : le moment fort tombe 5 images après le début du son ; démarrer l'effet 5 images avant l'action (`from={action - 5}`).
- Durée conseillée : 1,2 s au plus (`durationInFrames={36}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-pieces/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.62` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

73 images, soit 2,43 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPieces } from "./son-pieces.element";

// L'action a lieu à l'image 120 : le son démarre 5 images plus tôt.
<SonPieces from={120 - 5} durationInFrames={73} sonUrl={staticFile("son-pieces/pieces.mp3")} />
```
