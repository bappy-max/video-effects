---
slug: son-montee
nom: Montée de tension
categorie: Sons
tags: son, bruitage, sfx, tension, montée
description: Bruitage : montée de tension qui s'arrête net à 1,3 s.
duree: 41
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/montee.mp3
---

# Montée de tension

Montée de tension qui s'arrête net à 1,3 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Avant une révélation : démarrer 39 images avant, enchaîner sur `son-impact-grave` ou `son-tampon`.
- Placement : le moment fort tombe 39 images après le début du son ; démarrer l'effet 39 images avant l'action (`from={action - 39}`).
- Au plus 2 fois par vidéo.
- **Médias** : l'installation copie le fichier son dans `public/son-montee/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.79` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

41 images, soit 1,37 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonMontee } from "./son-montee.element";

// L'action a lieu à l'image 120 : le son démarre 39 images plus tôt.
<SonMontee from={120 - 39} durationInFrames={41} sonUrl={staticFile("son-montee/montee.mp3")} />
```
