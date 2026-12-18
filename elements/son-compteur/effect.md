---
slug: son-compteur
nom: Compteur rapide
categorie: Sons
tags: son, bruitage, sfx, temps, compteur, rapide
description: Bruitage : compteur numérique rapide, 16 clics réguliers par seconde.
duree: 60
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #dfe3e8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/compteur.mp3
---

# Compteur rapide

Compteur numérique rapide, 16 clics réguliers par seconde. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un chiffre qui défile : couper à la durée du compteur.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- Durée conseillée : 1,2 s au plus (`durationInFrames={36}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-compteur/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.7` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

60 images, soit 2 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonCompteur } from "./son-compteur.element";

// L'action a lieu à l'image 120.
<SonCompteur from={120} durationInFrames={60} sonUrl={staticFile("son-compteur/compteur.mp3")} />
```
