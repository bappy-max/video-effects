---
slug: son-glass-shatter
nom: Verre brisé
categorie: Sons
tags: son, bruitage, sfx, négatif, cassé, brisé, verre
description: Bruitage : verre qui se brise.
duree: 48
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #f0c4c0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/glass-shatter.mp3
---

# Verre brisé

Verre qui se brise. Son repris du pack video-agent-skills, sous licence MIT (texte de la licence : `medias/sons/LICENSE-video-agent-skills`). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Quelque chose qui se brise.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-glass-shatter/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.34` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

48 images, soit 1,6 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonGlassShatter } from "./son-glass-shatter.element";

// L'action a lieu à l'image 120.
<SonGlassShatter from={120} durationInFrames={48} sonUrl={staticFile("son-glass-shatter/glass-shatter.mp3")} />
```
