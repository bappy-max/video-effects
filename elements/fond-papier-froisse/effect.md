---
slug: fond-papier-froisse
nom: Fond papier froissé
categorie: Fonds
tags: fond, papier, froissé, chiffonné, texture, plis, relief, collage, artisanal, bleu
description: Un fond plein cadre de papier chiffonné, avec ses plis et ses ombres, fabriqué en code et de la couleur voulue.
duree: 60
fps: 30
loopable: oui
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 0
---

# Fond papier froissé

Une feuille de papier chiffonnée puis dépliée remplit l'écran : des facettes aux arêtes vives, éclairées en biais ; celles tournées vers la lumière pâlissent, les autres s'assombrissent, avec un grain fin de papier. La texture est calculée par le code, sans image, dans la couleur choisie. En option, les plis changent toutes les 4 images, façon animation image par image.

## Quand l'utiliser

- Fond d'un carton de texte ou d'une maquette (« Téléphone avec une vidéo dans l'écran ») pour un style collage, fait main.
- Changer de couleur à chaque carton pour rythmer une vidéo.
- À éviter : du petit texte directement dessus (les plis le brouillent ; poser le texte avec une ombre) ; un `relief` trop fort sur une couleur foncée.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#a9c6f0"` | Couleur du papier |
| `relief` | nombre | `5` | Profondeur des plis (0 : papier lisse) |
| `plis` | nombre entier | `7` | Nombre de facettes sur la largeur (petit : grands plis ; grand : petits plis serrés) |
| `lumiere` | nombre | `225` | Direction de la lumière en degrés |
| `bouger` | oui/non | `false` | Changer les plis toutes les 4 images |
| `graine` | texte | `"papier"` | Changer ce mot change la forme des plis |

## Durée

60 images, soit 2 s à 30 images par seconde ; le fond est fixe, on peut lui donner n'importe quelle durée.

Loopable : oui (le papier est immobile ; avec `bouger`, il change de plis sans raccord visible).

## Exemple d'appel

```tsx
import { FondPapierFroisse } from "./fond-papier-froisse.element";

<FondPapierFroisse from={0} durationInFrames={90} couleur="#f4c9b8" />
```
