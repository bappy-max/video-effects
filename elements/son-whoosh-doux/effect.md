---
slug: son-whoosh-doux
nom: Whoosh doux
categorie: Sons
tags: son, bruitage, sfx, transition, whoosh, doux
description: Bruitage : souffle de transition doux et aérien, pic à 0,26 s.
duree: 26
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #bfe3ea
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/whoosh-doux.mp3
---

# Whoosh doux

Souffle de transition doux et aérien, pic à 0,26 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Les transitions : démarrer 8 images avant la coupe (le pic tombe dessus) ; un objet qui traverse.
- Placement : le moment fort tombe 8 images après le début du son ; démarrer l'effet 8 images avant l'action (`from={action - 8}`).
- **Médias** : l'installation copie le fichier son dans `public/son-whoosh-doux/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.87` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

26 images, soit 0,87 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonWhooshDoux } from "./son-whoosh-doux.element";

// L'action a lieu à l'image 120 : le son démarre 8 images plus tôt.
<SonWhooshDoux from={120 - 8} durationInFrames={26} sonUrl={staticFile("son-whoosh-doux/whoosh-doux.mp3")} />
```
