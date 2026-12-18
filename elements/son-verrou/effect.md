---
slug: son-verrou
nom: Verrou
categorie: Sons
tags: son, bruitage, sfx, logement, verrou, sécuriser, bloqué, protégé, cadenas
description: Bruitage : verrou mécanique lourd : approche discrète puis un seul « clac » à 0,6 s.
duree: 34
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d6e4c8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/verrou.mp3
---

# Verrou

Verrou mécanique lourd : approche discrète puis un seul « clac » à 0,6 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un cadenas qui se ferme, un accès bloqué, des données protégées : démarrer 18 images avant le moment voulu.
- Placement : le moment fort tombe 20 images après le début du son ; démarrer l'effet 20 images avant l'action (`from={action - 20}`).
- **Médias** : l'installation copie le fichier son dans `public/son-verrou/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.27` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

34 images, soit 1,13 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonVerrou } from "./son-verrou.element";

// L'action a lieu à l'image 120 : le son démarre 20 images plus tôt.
<SonVerrou from={120 - 20} durationInFrames={34} sonUrl={staticFile("son-verrou/verrou.mp3")} />
```
