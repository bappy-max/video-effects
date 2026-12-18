---
slug: son-impact-grave
nom: Impact grave
categorie: Sons
tags: son, bruitage, sfx, tension, impact, grave
description: Bruitage : impact cinéma grave et profond, longue queue ; harmoniques ajoutées (sinon inaudible sur téléphone).
duree: 69
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/impact-grave.mp3
---

# Impact grave

Impact cinéma grave et profond, longue queue ; harmoniques ajoutées (sinon inaudible sur téléphone). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- LA révélation, le logo, un gros chiffre (une fois par vidéo).
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-impact-grave/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.34` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

69 images, soit 2,3 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonImpactGrave } from "./son-impact-grave.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonImpactGrave from={120 - 1} durationInFrames={69} sonUrl={staticFile("son-impact-grave/impact-grave.mp3")} />
```
