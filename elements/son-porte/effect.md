---
slug: son-porte
nom: Porte
categorie: Sons
tags: son, bruitage, sfx, logement, porte, déménagement, départ, quitté, arrive, entre
description: Bruitage : porte en bois : ouverture (0–0,5 s), passage discret, fermeture qui claque à 3,4 s.
duree: 132
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #d6e4c8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/porte.mp3
---

# Porte

Porte en bois : ouverture (0–0,5 s), passage discret, fermeture qui claque à 3,4 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un locataire qui entre ou qui part ; durée max 1,2 pour l'ouverture seule, ou démarrer plus tôt pour caler le claquement.
- Placement : le moment fort tombe 6 images après le début du son ; démarrer l'effet 6 images avant l'action (`from={action - 6}`).
- Durée conseillée : 1,2 s au plus (`durationInFrames={36}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-porte/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.34` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

132 images, soit 4,4 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonPorte } from "./son-porte.element";

// L'action a lieu à l'image 120 : le son démarre 6 images plus tôt.
<SonPorte from={120 - 6} durationInFrames={132} sonUrl={staticFile("son-porte/porte.mp3")} />
```
