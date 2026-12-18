---
slug: son-page-tourne
nom: Page qui tourne
categorie: Sons
tags: son, bruitage, sfx, documents, page, dossier, feuillet, annexe, tourne
description: Bruitage : frottement de papier fort au début (0,1–0,4 s), plus discret ensuite.
duree: 43
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e7dcc8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/page-tourne.mp3
---

# Page qui tourne

Frottement de papier fort au début (0,1–0,4 s), plus discret ensuite. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Une page qui tourne, un dossier feuilleté ; plus calme en moyenne, monter le gain (1,3–1,5).
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-page-tourne/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.34` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

43 images, soit 1,43 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPageTourne } from "./son-page-tourne.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonPageTourne from={120 - 1} durationInFrames={43} sonUrl={staticFile("son-page-tourne/page-tourne.mp3")} />
```
