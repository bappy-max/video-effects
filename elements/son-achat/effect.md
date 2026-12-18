---
slug: son-achat
nom: Achat validé
categorie: Sons
tags: son, bruitage, sfx, argent, paiement, abonnement, payé, payer, achat, validé
description: Bruitage : « cha-ching » d'achat façon appli/jeu : petits chocs brillants puis cloche claire qui résonne.
duree: 30
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e9d79a
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/achat.mp3
---

# Achat validé

« cha-ching » d'achat façon appli/jeu : petits chocs brillants puis cloche claire qui résonne. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un paiement validé, un abonnement souscrit, un gain (plus léger et plus « appli » que `son-caisse`).
- Placement : le moment fort tombe 4 images après le début du son ; démarrer l'effet 4 images avant l'action (`from={action - 4}`).
- **Médias** : l'installation copie le fichier son dans `public/son-achat/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.66` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

30 images, soit 1 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonAchat } from "./son-achat.element";

// L'action a lieu à l'image 120 : le son démarre 4 images plus tôt.
<SonAchat from={120 - 4} durationInFrames={30} sonUrl={staticFile("son-achat/achat.mp3")} />
```
