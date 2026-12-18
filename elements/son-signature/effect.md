---
slug: son-signature
nom: Signature
categorie: Sons
tags: son, bruitage, sfx, documents, signer, signature
description: Bruitage : stylo qui signe, petits traits rapprochés, paraphe final à 0,75 s.
duree: 28
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e7dcc8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/signature.mp3
---

# Signature

Stylo qui signe, petits traits rapprochés, paraphe final à 0,75 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un bail, un contrat, un état des lieux qu'on signe.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-signature/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.9` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

28 images, soit 0,93 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonSignature } from "./son-signature.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonSignature from={120 - 1} durationInFrames={28} sonUrl={staticFile("son-signature/signature.mp3")} />
```
