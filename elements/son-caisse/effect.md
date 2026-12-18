---
slug: son-caisse
nom: Caisse enregistreuse
categorie: Sons
tags: son, bruitage, sfx, argent, encaisser, rentre, gagne, bénéfice, rentabilité, caisse, enregistreuse
description: Bruitage : caisse enregistreuse mécanique : déclic puis « ding » de cloche qui résonne.
duree: 32
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e9d79a
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/caisse.mp3
---

# Caisse enregistreuse

Caisse enregistreuse mécanique : déclic puis « ding » de cloche qui résonne. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un paiement encaissé, un loyer reçu, un gain (plus marqué que `son-coin`).
- Placement : le moment fort tombe 4 images après le début du son ; démarrer l'effet 4 images avant l'action (`from={action - 4}`).
- Au plus 2 fois par vidéo.
- **Médias** : l'installation copie le fichier son dans `public/son-caisse/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.74` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

32 images, soit 1,07 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonCaisse } from "./son-caisse.element";

// L'action a lieu à l'image 120 : le son démarre 4 images plus tôt.
<SonCaisse from={120 - 4} durationInFrames={32} sonUrl={staticFile("son-caisse/caisse.mp3")} />
```
