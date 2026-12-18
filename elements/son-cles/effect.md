---
slug: son-cles
nom: Clés
categorie: Sons
tags: son, bruitage, sfx, logement, clés, remise, emménagement, entrée dans les lieux
description: Bruitage : petits chocs métalliques très aigus et nets, sans doute un trousseau de clés (identifié à la mesure).
duree: 18
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d6e4c8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/cles.mp3
---

# Clés

Petits chocs métalliques très aigus et nets, sans doute un trousseau de clés (identifié à la mesure). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une remise des clés, une entrée dans les lieux.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-cles/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.66` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

18 images, soit 0,6 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonCles } from "./son-cles.element";

// L'action a lieu à l'image 120.
<SonCles from={120} durationInFrames={18} sonUrl={staticFile("son-cles/cles.mp3")} />
```
