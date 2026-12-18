---
slug: son-appel
nom: Appel entrant
categorie: Sons
tags: son, bruitage, sfx, téléphone, appel, appelle, entrant
description: Bruitage : téléphone qui sonne sur silencieux : vibrations longues d'1 s (0–1,1 s puis 2,0–3,1 s).
duree: 102
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d8cdea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/appel.mp3
---

# Appel entrant

Téléphone qui sonne sur silencieux : vibrations longues d'1 s (0–1,1 s puis 2,0–3,1 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un appel entrant (un locataire qui appelle, un artisan) ; son plein : gain 0,4–0,5 ; durée max 1,2 pour une seule vibration.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- Durée conseillée : 1,2 s au plus (`durationInFrames={36}`), le fondu de sortie coupe proprement le reste.
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-appel/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.2` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

102 images, soit 3,4 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonAppel } from "./son-appel.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonAppel from={120 - 1} durationInFrames={102} sonUrl={staticFile("son-appel/appel.mp3")} />
```
