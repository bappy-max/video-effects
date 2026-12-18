---
slug: son-coeur
nom: Battement de cœur
categorie: Sons
tags: son, bruitage, sfx, tension, stress, angoisse, peur, inquiet, suspense, battement
description: Bruitage : battement de cœur réaliste en gros plan (« boum-boum »), 60 par minute ; harmoniques ajoutées (sinon inaudible sur téléphone).
duree: 300
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #3a3f4b
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/coeur.mp3
---

# Battement de cœur

Battement de cœur réaliste en gros plan (« boum-boum »), 60 par minute ; harmoniques ajoutées (sinon inaudible sur téléphone). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Stress, attente, suspense (un impayé, une échéance) ; gain bas, couper avant la révélation.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- Durée conseillée : 3 s au plus (`durationInFrames={90}`), le fondu de sortie coupe proprement le reste.
- Au plus 1 fois par vidéo (un son fort trop répété ne frappe plus).
- **Médias** : l'installation copie le fichier son dans `public/son-coeur/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.64` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

300 images, soit 10 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonCoeur } from "./son-coeur.element";

// L'action a lieu à l'image 120.
<SonCoeur from={120} durationInFrames={300} sonUrl={staticFile("son-coeur/coeur.mp3")} />
```
