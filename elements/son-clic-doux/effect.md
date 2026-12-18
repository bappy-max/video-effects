---
slug: son-clic-doux
nom: Clic doux
categorie: Sons
tags: son, bruitage, sfx, interface, clique, cliquer, bouton, choisir, clic, doux
description: Bruitage : clic d'interface très doux, grave et feutré.
duree: 24
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c9d8f0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/clic-doux.mp3
---

# Clic doux

Clic d'interface très doux, grave et feutré. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un bouton pressé, une option choisie, un élément qui s'enclenche.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-clic-doux/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.31` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

24 images, soit 0,8 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonClicDoux } from "./son-clic-doux.element";

// L'action a lieu à l'image 120.
<SonClicDoux from={120} durationInFrames={24} sonUrl={staticFile("son-clic-doux/clic-doux.mp3")} />
```
