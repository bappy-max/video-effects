---
slug: autocollant-photo
nom: Autocollant photo
categorie: Annotations
tags: autocollant, sticker, photo détourée, image, objet, découpé, bord blanc, flotter, titre, décoration
description: Une image détourée surgit avec un bord blanc d'autocollant et une ombre, un petit titre manuscrit dessous, puis flotte doucement.
duree: 60
fps: 30
loopable: non
largeur: 460
hauteur: 520
mode: component-owned-sequence
fond_apercu: #2f3b52
image_affiche: 30
dependances: @remotion/google-fonts
medias: photoUrl=exemple-objet-detoure.png
sons: son-pop-doux
---

# Autocollant photo

Une image détourée (un objet, un animal, un lieu) surgit en tournant, entourée d'un bord blanc comme un autocollant découpé, avec une ombre portée. Un petit titre manuscrit en capitales s'affiche dessous, et l'ensemble flotte doucement.

## Quand l'utiliser

- Illustrer un mot de la voix par un objet : une maison, des clés, un pays, un animal (« en Australie »).
- Décorer un plan vidéo avec un élément qui ne bouge pas avec la caméra.
- **Médias** : l'installation fournit une image d'exemple (`public/autocollant-photo/exemple-objet-detoure.png`, une maison dessinée) ; la remplacer dans le réglage `photoUrl` par un PNG transparent (remove.bg, Canva, « Copier le sujet » de l'iPhone).
- À éviter : une photo non détourée (le bord blanc fait alors un simple cadre) ; un titre de plus de 12 caractères.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `photoUrl` | photo | aucun (exemple fourni à l'installation) | L'image détourée, en PNG transparent |
| `titre` | texte | `"Ma maison"` | Petit titre sous l'image (vide : aucun) |
| `couleurTitre` | couleur | `"#8ee8f0"` | Couleur du titre |
| `contour` | oui/non | `true` | Bord blanc d'autocollant autour de l'image |
| `couleurContour` | couleur | `"#ffffff"` | Couleur du bord |
| `epaisseurContour` | nombre | `10` | Épaisseur du bord en pixels |
| `flotter` | oui/non | `true` | Faire flotter doucement l'autocollant |

## Durée

60 images, soit 2 s à 30 images par seconde : l'autocollant surgit en 10 images environ, puis flotte jusqu'à la fin et disparaît avec l'effet.

Loopable : non (l'autocollant surgit une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { AutocollantPhoto } from "./autocollant-photo.element";

<AutocollantPhoto from={30} durationInFrames={60} photoUrl={staticFile("cles.png")} titre="Les clés" style={{ position: "absolute", left: 310, top: 300 }} />
```
