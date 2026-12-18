---
slug: son-whoosh
nom: Whoosh sec
categorie: Sons
tags: son, bruitage, sfx, transition, whoosh
description: Bruitage : souffle aigu et sec qui balaie de gauche à droite.
duree: 10
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #bfe3ea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/whoosh.mp3
---

# Whoosh sec

Souffle aigu et sec qui balaie de gauche à droite. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une transition sèche, un objet qui vole vite.
- Placement : le moment fort tombe 5 images après le début du son ; démarrer l'effet 5 images avant l'action (`from={action - 5}`).
- **Médias** : l'installation copie le fichier son dans `public/son-whoosh/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.75` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

10 images, soit 0,33 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonWhoosh } from "./son-whoosh.element";

// L'action a lieu à l'image 120 : le son démarre 5 images plus tôt.
<SonWhoosh from={120 - 5} durationInFrames={10} sonUrl={staticFile("son-whoosh/whoosh.mp3")} />
```
