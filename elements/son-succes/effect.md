---
slug: son-succes
nom: Succès
categorie: Sons
tags: son, bruitage, sfx, positif, validé, réglé, accepté, réussi, solution, bonne nouvelle, succès
description: Bruitage : arpège doux et rêveur qui monte (5 notes en 0,6 s) puis résonne.
duree: 72
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c8e8d4
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/succes.mp3
---

# Succès

Arpège doux et rêveur qui monte (5 notes en 0,6 s) puis résonne. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un résultat positif qui n'est pas un paiement : un dossier validé, un problème réglé, la bonne réponse ; la dernière note tombe à 0,3 s.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- Au plus 2 fois par vidéo.
- **Médias** : l'installation copie le fichier son dans `public/son-succes/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.56` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

72 images, soit 2,4 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonSucces } from "./son-succes.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonSucces from={120 - 1} durationInFrames={72} sonUrl={staticFile("son-succes/succes.mp3")} />
```
