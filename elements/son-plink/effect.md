---
slug: son-plink
nom: Plink
categorie: Sons
tags: son, bruitage, sfx, positif, plink
description: Bruitage : petite note claire et brève.
duree: 11
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c8e8d4
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/plink.mp3
---

# Plink

Petite note claire et brève. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Chaque élément d'une série (jetons, lots, coches) : monter d'un demi-ton à chaque fois avec `demiTons` (0, 1, 2…).
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-plink/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.46` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |
| `demiTons` | nombre | `0` | Hauteur en demi-tons (une série qui monte : 0, 1, 2…) |

## Durée

11 images, soit 0,37 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPlink } from "./son-plink.element";

// L'action a lieu à l'image 120.
<SonPlink from={120} durationInFrames={11} sonUrl={staticFile("son-plink/plink.mp3")} demiTons={2} />
```
