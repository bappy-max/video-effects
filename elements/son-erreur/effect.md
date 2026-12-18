---
slug: son-erreur
nom: Erreur
categorie: Sons
tags: son, bruitage, sfx, négatif, impayé, retard, refus, erreur, oubli, litige, incomplet, rejet
description: Bruitage : erreur d'interface façon jeu : deux « bonk » graves (0 et 0,14 s).
duree: 18
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #f0c4c0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/erreur.mp3
---

# Erreur

Erreur d'interface façon jeu : deux « bonk » graves (0 et 0,14 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un impayé, un refus, une erreur, un dossier incomplet ; harmoniques ajoutées pour qu'il reste audible sur un haut-parleur de téléphone (l'original est à 85 % sous 300 Hz).
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- Au plus 3 fois par vidéo.
- **Médias** : l'installation copie le fichier son dans `public/son-erreur/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.92` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

18 images, soit 0,6 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonErreur } from "./son-erreur.element";

// L'action a lieu à l'image 120.
<SonErreur from={120} durationInFrames={18} sonUrl={staticFile("son-erreur/erreur.mp3")} />
```
