---
slug: son-horloge
nom: Horloge
categorie: Sons
tags: son, bruitage, sfx, temps, préavis, délai, échéance, attend, attente, compte à rebours, horloge
description: Bruitage : horloge murale douce, un tic par seconde (0, 1, 2, 3, 4 s, soit toutes les 30 images) ; souffle coupé entre les tics.
duree: 133
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #dfe3e8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/horloge.mp3
---

# Horloge

Horloge murale douce, un tic par seconde (0, 1, 2, 3, 4 s, soit toutes les 30 images) ; souffle coupé entre les tics. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un préavis, une échéance, un délai qui court ; couper à la durée voulue.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- Durée conseillée : 2,5 s au plus (`durationInFrames={75}`), le fondu de sortie coupe proprement le reste.
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-horloge/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.52` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

133 images, soit 4,43 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonHorloge } from "./son-horloge.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonHorloge from={120 - 1} durationInFrames={133} sonUrl={staticFile("son-horloge/horloge.mp3")} />
```
