---
slug: curseur-clic
nom: Curseur qui clique
categorie: Annotations
tags: curseur, clic, cliquer, main, souris, pointeur, bouton, lien, interface, tutoriel
description: Une petite main (ou une flèche de souris) arrive en glissant, clique, et un cercle s'élargit au point du clic.
duree: 30
fps: 30
loopable: non
largeur: 160
hauteur: 180
mode: component-owned-sequence
fond_apercu: #7d8a96
image_affiche: 18
sons: son-clic-souris
---

# Curseur qui clique

Une main blanche au contour noir, l'index levé, arrive en glissant depuis le bas à droite, ralentit, puis clique : elle s'enfonce un instant et un cercle blanc s'élargit et s'efface autour du doigt.

## Quand l'utiliser

- Faire « cliquer » sur une image, une vidéo, un bouton ou un lien, au moment où la voix dit « clique », « choisis », « elle sélectionne ».
- Dans un tutoriel d'application, pour montrer où appuyer.
- Placer la boîte pour que la pointe du doigt (en haut à gauche de la boîte) tombe sur la cible.
- À éviter : sur un fond blanc avec `couleur` blanche (seul le contour reste visible) ; plusieurs clics d'affilée avec le même curseur, en mettre un par clic.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `forme` | `"main"` / `"fleche"` | `"main"` | Main avec l'index levé, ou flèche de souris |
| `couleur` | couleur | `"#ffffff"` | Couleur du curseur et du cercle du clic |
| `couleurContour` | couleur | `"#111111"` | Couleur du contour du curseur |
| `distance` | nombre | `260` | Distance en pixels d'où arrive le curseur |
| `angle` | nombre | `35` | Direction d'arrivée en degrés (0 : depuis la droite ; 90 : depuis le bas ; 180 : depuis la gauche) |
| `dureeArrivee` | nombre entier | `12` | Images pour que le curseur arrive |
| `imageClic` | nombre entier | `16` | Image du clic |

## Durée

30 images, soit 1 s à 30 images par seconde : le curseur arrive en 12 images, attend, clique à l'image 16 (il s'enfonce 3 images, le cercle s'élargit en 9 images), puis reste jusqu'à la fin. Si on raccourcit l'effet, le clic arrive au plus tard 4 images avant la fin.

Loopable : non (un seul clic).

## Exemple d'appel

```tsx
import { CurseurClic } from "./curseur-clic.element";

<CurseurClic from={45} durationInFrames={30} style={{ position: "absolute", left: 520, top: 980 }} />
```
