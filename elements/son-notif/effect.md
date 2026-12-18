---
slug: son-notif
nom: Notification
categorie: Sons
tags: son, bruitage, sfx, téléphone, notif, message, rappel, alerte, mail, notification
description: Bruitage : notification « premium », deux notes claires (sol, puis ré aigu) qui résonnent.
duree: 38
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d8cdea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/notif.mp3
---

# Notification

Notification « premium », deux notes claires (sol, puis ré aigu) qui résonnent. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un message reçu, un rappel, une alerte douce (loyer reçu, échéance).
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-notif/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.64` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

38 images, soit 1,27 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonNotif } from "./son-notif.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonNotif from={120 - 1} durationInFrames={38} sonUrl={staticFile("son-notif/notif.mp3")} />
```
