---
slug: son-coin
nom: Pièce
categorie: Sons
tags: son, bruitage, sfx, argent, pièce
description: Bruitage : pièce : deux notes brèves.
duree: 16
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e9d79a
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/coin.mp3
---

# Pièce

Pièce : deux notes brèves. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une pièce isolée, très discrète (sinon `son-pieces`, `son-achat`, `son-caisse`).
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-coin/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.27` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

16 images, soit 0,53 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonCoin } from "./son-coin.element";

// L'action a lieu à l'image 120.
<SonCoin from={120} durationInFrames={16} sonUrl={staticFile("son-coin/coin.mp3")} />
```
