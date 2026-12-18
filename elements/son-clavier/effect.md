---
slug: son-clavier
nom: Clavier
categorie: Sons
tags: son, bruitage, sfx, interface, écrire, tape, taper, saisi, recherche, clavier
description: Bruitage : frappe très douce sur un clavier (deux rafales, pause à 1,4–1,9 s).
duree: 113
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #c9d8f0
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/clavier.mp3
---

# Clavier

Frappe très douce sur un clavier (deux rafales, pause à 1,4–1,9 s). Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- Un texte qui s'écrit, une recherche, un message tapé ; couper à la durée du texte.
- Placement : le moment fort tombe 1 images après le début du son ; démarrer l'effet 1 images avant l'action (`from={action - 1}`).
- Durée conseillée : 1,5 s au plus (`durationInFrames={45}`), le fondu de sortie coupe proprement le reste.
- **Médias** : l'installation copie le fichier son dans `public/son-clavier/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `0.81` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

113 images, soit 3,77 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonClavier } from "./son-clavier.element";

// L'action a lieu à l'image 120 : le son démarre 1 images plus tôt.
<SonClavier from={120 - 1} durationInFrames={113} sonUrl={staticFile("son-clavier/clavier.mp3")} />
```
