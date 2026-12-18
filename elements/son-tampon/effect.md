---
slug: son-tampon
nom: Tampon encreur
categorie: Sons
tags: son, bruitage, sfx, documents, tampon, validé, approuvé, payé, envoyé, certifié, encreur
description: Bruitage : tampon encreur qui frappe le papier, puis un second contact léger à 0,36 s.
duree: 17
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #e7dcc8
image_affiche: 0
dependances: @remotion/media
medias: sonUrl=sons/tampon.mp3
---

# Tampon encreur

Tampon encreur qui frappe le papier, puis un second contact léger à 0,36 s. Son généré sur ElevenLabs puis nettoyé (silence coupé, crête à −3 dBFS). L'effet ne dessine rien : il joue le son à l'endroit où on le pose dans la vidéo.

## Quand l'utiliser

- « Payé », « Envoyé », « Validé » ; durée max 0,3 pour un seul coup.
- Placement : le son attaque tout de suite ; démarrer l'effet sur l'image de l'action.
- **Médias** : l'installation copie le fichier son dans `public/son-tampon/` et le branche sur `sonUrl`. C'est le son lui-même : le garder (ou mettre un autre bruitage dans `sonUrl`).
- À éviter : plus de deux sons au même moment ; un bruitage sur chaque phrase (le son perd son effet).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `sonUrl` | son | aucun | Le fichier son (branché à l'installation) |
| `volume` | nombre | `1.06` | Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres sons de la bibliothèque) |
| `fonduSortie` | nombre entier | `3` | Images de fondu à la fin de l'effet, pour couper le son sans clic |

## Durée

17 images, soit 0,57 s à 30 images par seconde : la durée du son. Raccourcir l'effet coupe le son, avec un fondu de `fonduSortie` images ; le rallonger ajoute du silence.

Loopable : non (c'est un son ponctuel).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { SonTampon } from "./son-tampon.element";

// L'action a lieu à l'image 120.
<SonTampon from={120} durationInFrames={17} sonUrl={staticFile("son-tampon/tampon.mp3")} />
```
