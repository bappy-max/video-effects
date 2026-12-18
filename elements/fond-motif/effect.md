---
slug: fond-motif
nom: Fond à motif
categorie: Fonds
tags: fond, rayures, pois, motif, arrière-plan, papier, pastel, boucle
description: Un fond plein cadre à rayures verticales ou à pois en quinconce, immobile ou qui défile doucement.
duree: 60
fps: 30
loopable: oui
largeur: plein-cadre
mode: component-owned-sequence
image_affiche: 30
---

# Fond à motif

Un fond qui remplit tout le cadre, à rayures verticales ou à pois en quinconce, dans des couleurs douces. Il peut rester immobile ou défiler lentement.

## Quand l'utiliser

- Derrière un gros titre, une question (« Pourquoi ? ») ou une image détourée, pour changer du fond uni sans charger l'image.
- Rythmer une vidéo en alternant plusieurs fonds à motif entre les séquences filmées.
- Rayures bleu pâle sur blanc (par défaut), rayures vert sauge (`couleurMotif: "#cad8a9"`, `espacement: 180`, `taille: 90`), pois gris sur crème (`motif: "pois"`, `couleurFond: "#fef9db"`, `couleurMotif: "#a8a48f"`, `espacement: 130`, `taille: 18`).
- À éviter : un texte fin posé directement sur des rayures très contrastées (il devient difficile à lire).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `motif` | `"rayures"` / `"pois"` | `"rayures"` | Rayures verticales ou pois en quinconce |
| `couleurFond` | couleur | `"#fdfdfd"` | Couleur du fond |
| `couleurMotif` | couleur | `"#dae3f0"` | Couleur des rayures ou des pois |
| `espacement` | nombre | `72` | Pas du motif en pixels (d'une rayure à la suivante, d'un pois au suivant) |
| `taille` | nombre | `29` | Largeur d'une rayure ou diamètre d'un pois, en pixels |
| `defilement` | nombre | `0` | Défilement en pixels par image ; 0 : immobile, 1 à 2 : défilement lent |

## Durée

60 images, soit 2 s à 30 images par seconde, mais le fond peut durer aussi longtemps que voulu : il ne contient ni entrée ni sortie.

Loopable : oui (immobile par défaut ; avec un défilement, le motif se répète à l'identique tous les `espacement` pixels).

## Exemple d'appel

```tsx
import { FondMotif } from "./fond-motif.element";

<FondMotif from={0} durationInFrames={90} motif="pois" couleurFond="#fef9db" couleurMotif="#a8a48f" espacement={130} taille={18} />
```
