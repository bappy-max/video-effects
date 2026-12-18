---
slug: son-chime
nom: Carillon
categorie: Sons
tags: son, bruitage, sfx, positif, carillon
description: Bruitage : carillon clair qui résonne.
duree: 34
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c8e8d4
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/chime.mp3
---

# Carillon

Carillon clair qui résonne. Son synthétisé par code (sans enregistrement), libre de droits. L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un résultat, un chiffre qui atterrit, un tampon positif.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-chime/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.45` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

34 images, soit 1,13 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonChime } from "./son-chime.element";

// L'action a lieu à l'image 120.
<SonChime from={120} durationInFrames={34} sonUrl={staticFile("son-chime/chime.mp3")} />
```
