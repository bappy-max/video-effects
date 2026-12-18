---
slug: traits-accent
nom: Traits d'accent
categorie: Annotations
tags: accent, traits, éclat, emphase, chiffre, surprise, dessin, bande dessinée
description: Quatre petits traits en éventail, dessinés à la main, qui font « claquer » le mot ou le chiffre placé à côté.
duree: 30
fps: 30
loopable: oui
largeur: 260
hauteur: 260
mode: component-owned-sequence
fond_apercu: #4c010e
image_affiche: 10
sons: son-pop
---

# Traits d'accent

Quatre traits pointus, en éventail, comme ceux qu'on dessine à côté d'un mot pour dire « attention ! ». Ils apparaissent d'un coup et tremblent légèrement d'une image à l'autre, comme un dessin animé fait main.

## Quand l'utiliser

- Placé contre le coin haut-gauche d'un chiffre ou d'un mot fort, pour le faire ressortir au moment où il est dit (à combiner avec « Mot fort et annotation manuscrite »).
- Souligner une surprise, une bonne nouvelle ou un chiffre étonnant.
- Les traits visent le coin bas-droit de leur boîte : régler `rotation` pour les placer à un autre coin (90 : coin haut-droit du mot, 180, 270).
- À éviter : en continu sur toute une vidéo, ou sur un fond de la même couleur que les traits.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `couleur` | couleur | `"#ffffff"` | Couleur des traits |
| `rotation` | nombre | `0` | Rotation en degrés ; à 0, les traits visent le coin bas-droit de la boîte |
| `tremblement` | oui/non | `true` | Les traits tremblent légèrement, comme dessinés à la main |
| `imagesParPose` | nombre entier | `3` | Images entre deux poses du tremblement |

Pour changer la taille, agrandir ou réduire la boîte (`width` et `height` du style) : les traits suivent.

## Durée

30 images, soit 1 s à 30 images par seconde. Les traits apparaissent dès la première image et restent jusqu'à la fin ; on peut raccourcir ou allonger l'effet librement.

Loopable : oui (le tremblement revient à sa première pose toutes les 3 poses).

## Exemple d'appel

```tsx
import { TraitsAccent } from "./traits-accent.element";

<TraitsAccent from={40} durationInFrames={30} couleur="#ffffff" />
```
