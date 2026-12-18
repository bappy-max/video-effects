---
slug: son-enveloppe
nom: Enveloppe qu'on déchire
categorie: Sons
tags: son, bruitage, sfx, documents, courrier, lettre, relance, recommandé, mise en demeure, enveloppe, déchire
description: Bruitage : enveloppe cachetée qu'on manipule puis qu'on déchire (pic à 0,84 s).
duree: 30
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e7dcc8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/enveloppe.mp3
---

# Enveloppe qu'on déchire

Enveloppe cachetée qu'on manipule puis qu'on déchire (pic à 0,84 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un courrier, une relance, une mise en demeure qu'on ouvre : caler la déchirure sur l'ouverture.
- Placement : le moment fort tombe 25 images après le début du son ; démarrer l'effet 25 images avant l'action (`from={action - 25}`).
- **Médias** : l'installation copie le fichier son dans `public/son-enveloppe/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.04` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

30 images, soit 1 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonEnveloppe } from "./son-enveloppe.element";

// L'action a lieu à l'image 120 : le son démarre 25 images plus tôt.
<SonEnveloppe from={120 - 25} durationInFrames={30} sonUrl={staticFile("son-enveloppe/enveloppe.mp3")} />
```
