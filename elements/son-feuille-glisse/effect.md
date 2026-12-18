---
slug: son-feuille-glisse
nom: Feuille qui glisse
categorie: Sons
tags: son, bruitage, sfx, documents, quittance, document, justificatif, contrat, facture, feuille, glisse
description: Bruitage : feuille de papier épais qui glisse sur un bureau, régulier.
duree: 27
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e7dcc8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/feuille-glisse.mp3
---

# Feuille qui glisse

Feuille de papier épais qui glisse sur un bureau, régulier. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un document qui entre à l'écran, une quittance qu'on tend.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- **Médias** : l'installation copie le fichier son dans `public/son-feuille-glisse/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.38` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

27 images, soit 0,9 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonFeuilleGlisse } from "./son-feuille-glisse.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonFeuilleGlisse from={120 - 1} durationInFrames={27} sonUrl={staticFile("son-feuille-glisse/feuille-glisse.mp3")} />
```
