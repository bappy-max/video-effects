---
slug: son-impact-boom
nom: Impact boom
categorie: Sons
tags: son, bruitage, sfx, tension, impact, boom
description: Bruitage : impact grave et profond, façon bande-annonce ; harmoniques ajoutées pour le téléphone.
duree: 53
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/impact-boom.mp3
---

# Impact boom

Impact grave et profond, façon bande-annonce ; harmoniques ajoutées pour le téléphone. Son repris du pack video-agent-skills, sous licence MIT (texte de la licence : `medias/sons/LICENSE-video-agent-skills`). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- LA révélation, un gros chiffre (harmoniques ajoutées pour le téléphone).
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-impact-boom/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.35` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

53 images, soit 1,77 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonImpactBoom } from "./son-impact-boom.element";

// L'action a lieu à l'image 120.
<SonImpactBoom from={120} durationInFrames={53} sonUrl={staticFile("son-impact-boom/impact-boom.mp3")} />
```
