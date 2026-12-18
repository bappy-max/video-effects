---
slug: texte-en-arc
nom: Texte en arc qui défile
categorie: Textes
tags: arc, courbe, texte courbé, défilement, glisser, bandeau, phrase, serif, mouvement
description: Une phrase posée sur une courbe glisse d'un bord à l'autre de l'écran, comme un bandeau arrondi.
duree: 45
fps: 30
loopable: non
largeur: 1000
hauteur: 360
mode: component-owned-sequence
fond_apercu: #5a5550
image_affiche: 22
dependances: @remotion/google-fonts
sons: son-whoosh-doux
---

# Texte en arc qui défile

Une phrase en serif grasse, posée sur un arc de cercle, glisse lentement le long de la courbe, à vitesse constante, et passe au milieu à mi-effet. Les bords de la boîte s'effacent en fondu : si la phrase glisse assez loin, elle s'efface doucement au lieu d'être coupée net.

## Quand l'utiliser

- Une courte phrase qui accompagne un plan calme : « En partant de rien », « Un an plus tard ».
- Un bandeau léger qui traverse le bas de l'écran pendant qu'on parle d'autre chose.
- Régler `vitesse` selon l'effet voulu : 3 px par image pour une phrase qui dérive en restant lisible, 15 pour une phrase qui traverse l'écran.
- À éviter : une phrase de plus de 22 caractères à la taille par défaut (elle déborde de l'arc ; baisser `taillePolice`) ; une vitesse au-dessus de 20, illisible.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"En partant de rien"` | Le texte qui glisse sur l'arc |
| `couleur` | couleur | `"#fdf0b0"` | Couleur du texte |
| `taillePolice` | nombre | `84` | Taille du texte en pixels |
| `courbure` | nombre | `0.3` | Courbure de l'arc, de -0.45 à 0.45 (0 : droit ; négatif : en creux) |
| `sens` | `"vers-la-droite"` / `"vers-la-gauche"` | `"vers-la-droite"` | Sens du défilement |
| `vitesse` | nombre | `3` | Pixels parcourus par image (0 : immobile au centre) |

## Durée

45 images, soit 1,5 s à 30 images par seconde, sans entrée ni sortie : le texte glisse du début à la fin et passe au centre à l'image 22. Si on rallonge l'effet, le texte parcourt plus de chemin et peut s'effacer dans les bords ; baisser alors `vitesse`.

Loopable : non (le texte traverse une fois).

## Exemple d'appel

```tsx
import { TexteEnArc } from "./texte-en-arc.element";

<TexteEnArc from={30} durationInFrames={45} texte="Un an plus tard" sens="vers-la-gauche" />
```
