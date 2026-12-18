---
slug: son-perceuse
nom: Perceuse
categorie: Sons
tags: son, bruitage, sfx, travaux, percer, chantier, installation, perceuse
description: Bruitage : perceuse : démarrage (0–0,35 s), perçage plein (0,35–1,3 s), arrêt.
duree: 71
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #f0d4b0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/perceuse.mp3
---

# Perceuse

Perceuse : démarrage (0–0,35 s), perçage plein (0,35–1,3 s), arrêt. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Les travaux, une réparation ; durée max 1,0 pour une rafale courte.
- Placement : le moment fort tombe 10 images après le début du son ; démarrer l'effet 10 images avant l'action (`from={action - 10}`).
- Durée conseillée : 1 s au plus (`durationInFrames={30}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-perceuse/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.41` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

71 images, soit 2,37 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPerceuse } from "./son-perceuse.element";

// L'action a lieu à l'image 120 : le son démarre 10 images plus tôt.
<SonPerceuse from={120 - 10} durationInFrames={71} sonUrl={staticFile("son-perceuse/perceuse.mp3")} />
```
