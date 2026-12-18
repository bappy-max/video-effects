---
slug: fleche-dessinee
nom: Flèche dessinée
categorie: Annotations
tags: flèche, pointer, montrer, dessin, main levée, feutre, stylo, annotation, indiquer
description: Une flèche tracée à main levée qui se dessine puis reçoit sa pointe, pour montrer un détail à l'écran.
duree: 45
fps: 30
loopable: non
largeur: 420
hauteur: 260
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 30
sons: son-feutre
---

# Flèche dessinée

Un trait de feutre légèrement tremblé part du coin bas-gauche de la boîte et file en arc vers le coin haut-droit, puis la pointe se dessine au bout. On dirait quelqu'un qui montre un détail au stylo.

## Quand l'utiliser

- Montrer un montant, un bouton, une ligne d'un document ou une case d'un formulaire au moment où la voix en parle.
- Orienter la flèche en tournant la boîte (`rotate` dans le style) et régler sa longueur avec `width` et `height` : la flèche va toujours du coin bas-gauche au coin haut-droit.
- Avec « Entourage au feutre » : la flèche part d'un texte et l'entourage marque la cible.
- À éviter : une cible qui bouge (la flèche ne la suit pas) ; plusieurs flèches à la fois.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#e3412f"` | Couleur du trait |
| `epaisseur` | nombre | `9` | Épaisseur du trait en pixels |
| `courbure` | nombre | `0.35` | Courbure de l'arc, de -1 à 1 (0 : flèche droite ; négatif : l'arc part de l'autre côté) |
| `dureeTrace` | nombre entier | `14` | Images pour dessiner toute la flèche, pointe comprise |
| `graine` | texte | `"fleche"` | Changer ce mot change le tremblement du trait |

## Durée

45 images, soit 1,5 s à 30 images par seconde : le trait se dessine pendant les trois quarts de `dureeTrace` (environ 10 images), la pointe pendant le dernier quart, puis la flèche reste affichée jusqu'à la fin et disparaît avec l'effet. Si on raccourcit l'effet en dessous de `dureeTrace`, le tracé s'accélère pour finir avant la fin.

Loopable : non (la flèche se dessine une fois).

## Exemple d'appel

```tsx
import { FlecheDessinee } from "./fleche-dessinee.element";

<FlecheDessinee from={30} durationInFrames={45} couleur="#e3412f" style={{ width: 420, height: 260, rotate: "20deg" }} />
```
