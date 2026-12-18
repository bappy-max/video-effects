---
slug: son-serrure
nom: Serrure
categorie: Sons
tags: son, bruitage, sfx, logement, serrure, ouvrir, fermé à clé
description: Bruitage : clé qui tourne dans une serrure, deux tours (clacs à 0,7 s et 2,1 s).
duree: 81
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d6e4c8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/serrure.mp3
---

# Serrure

Clé qui tourne dans une serrure, deux tours (clacs à 0,7 s et 2,1 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une porte qu'on déverrouille, une entrée dans les lieux ; durée max 1,1 pour un seul tour.
- Placement : le moment fort tombe 21 images après le début du son ; démarrer l'effet 21 images avant l'action (`from={action - 21}`).
- Durée conseillée : 1,1 s au plus (`durationInFrames={33}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-serrure/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.07` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

81 images, soit 2,7 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonSerrure } from "./son-serrure.element";

// L'action a lieu à l'image 120 : le son démarre 21 images plus tôt.
<SonSerrure from={120 - 21} durationInFrames={81} sonUrl={staticFile("son-serrure/serrure.mp3")} />
```
