---
slug: surligneur
nom: Surligneur
categorie: Annotations
tags: surligner, surligneur, fluo, stabilo, marqueur, mettre en avant, phrase, document, texte
description: Un coup de surligneur fluo qui passe de gauche à droite sous une phrase ou un mot.
duree: 45
fps: 30
loopable: non
largeur: 600
hauteur: 90
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 30
sons: son-feutre
---

# Surligneur

Une bande de couleur fluo, aux bords un peu irréguliers et aux extrémités biseautées, s'étire de gauche à droite comme un coup de surligneur, vite au début puis plus lentement. La couleur se mélange au fond, le texte reste lisible à travers.

## Quand l'utiliser

- Mettre en avant une phrase d'un bail, d'un courrier ou d'une capture d'écran au moment où la voix la lit.
- Souligner un mot clé d'un titre : redimensionner la boîte (`width`, `height` du style) à la taille du mot.
- **Fond clair** : poser le surligneur par-dessus le texte (il se mélange au fond en mode « produit »). **Fond foncé** : le placer **sous** le texte, sinon la couleur disparaît presque.
- À éviter : un texte sur plusieurs lignes (un surligneur par ligne) ; un texte qui bouge.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#ffe45c"` | Couleur du surligneur |
| `opacite` | nombre | `0.85` | Opacité de la couleur, de 0 à 1 |
| `dureeTrace` | nombre entier | `10` | Images pour surligner toute la longueur |
| `inclinaison` | nombre | `-1.5` | Inclinaison en degrés, comme un geste à la main |
| `graine` | texte | `"surligneur"` | Changer ce mot change les irrégularités des bords |

## Durée

45 images, soit 1,5 s à 30 images par seconde : le surligneur passe en 10 images (0,33 s), puis reste affiché jusqu'à la fin et disparaît avec l'effet. Si on raccourcit l'effet en dessous de `dureeTrace`, le passage s'accélère pour finir avant la fin.

Loopable : non (le trait passe une fois).

## Exemple d'appel

```tsx
import { Surligneur } from "./surligneur.element";

<Surligneur from={30} durationInFrames={45} couleur="#ffe45c" style={{ width: 520, height: 80 }} />
```
