---
slug: entourage-au-feutre
nom: Entourage au feutre
categorie: Annotations
tags: cercle, entourer, feutre, stylo, dessin, main levée, surligner, annotation, date
description: Un cercle tracé à main levée, en deux tours de feutre, qui se dessine autour d'un mot, d'une date ou d'un détail.
duree: 45
fps: 30
loopable: non
largeur: 520
hauteur: 220
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 30
sons: son-feutre
---

# Entourage au feutre

Un trait de feutre rouge se dessine en deux tours rapides, comme quelqu'un qui entoure un mot sur une feuille. Les tours ne se superposent pas tout à fait, ce qui donne l'aspect fait main.

## Quand l'utiliser

- Attirer l'œil sur une date, un montant, une ligne de document ou un détail d'une image au moment où la voix en parle.
- Sur une capture d'écran ou un document filmé : redimensionner la boîte (`width`, `height` du style) pour entourer exactement la zone voulue.
- À éviter : sur un mot en mouvement (le cercle ne le suit pas), ou plusieurs entourages en même temps.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#e3412f"` | Couleur du feutre |
| `epaisseur` | nombre | `8` | Épaisseur du trait en pixels |
| `tours` | nombre entier | `2` | Nombre de tours du cercle (1 à 5) |
| `dureeTrace` | nombre entier | `12` | Images pour tracer le cercle |
| `graine` | texte | `"feutre"` | Changer ce mot change la forme du tracé |

## Durée

45 images, soit 1,5 s à 30 images par seconde : le cercle se trace en 12 images (0,4 s), puis reste affiché jusqu'à la fin et disparaît avec l'effet. Si on raccourcit l'effet en dessous de 12 images, le tracé s'accélère pour finir avant la fin.

Loopable : non (le cercle se dessine une fois).

## Exemple d'appel

```tsx
import { EntourageAuFeutre } from "./entourage-au-feutre.element";

<EntourageAuFeutre from={60} durationInFrames={45} couleur="#e3412f" style={{ width: 400, height: 180 }} />
```
