---
slug: mot-fort-annotation
nom: Mot fort et annotation manuscrite
categorie: Textes
tags: titre, mot, chiffre, manuscrit, annotation, calligraphie, emphase, reel, tiktok
description: Un mot ou un chiffre très gras qui apparaît d'un coup, puis un petit mot manuscrit qui s'accroche en biais en dessous.
duree: 45
fps: 30
loopable: non
largeur: 900
hauteur: 420
mode: component-owned-sequence
fond_apercu: #4c010e
image_affiche: 30
dependances: @remotion/google-fonts
sons: son-impact, son-feutre
---

# Mot fort et annotation manuscrite

Un mot ou un chiffre en lettres très grasses apparaît d'un coup sur l'image. Quelques images plus tard, un petit mot à l'écriture manuscrite vient se glisser en dessous, légèrement penché, en mordant un peu sur le mot fort (« 272 » puis « jours »).

## Quand l'utiliser

- Faire claquer un chiffre ou un mot-clé au moment exact où la voix le prononce, avec un complément plus doux (« 272 / jours », « rien / de tout ça… »).
- Présenter une personne ou un sujet en ouverture : l'annotation peut aussi apparaître avant le mot fort (« voici / Éline »).
- Les apparitions sont sèches, sans fondu : c'est ce qui donne le rythme des vidéos courtes montées sur la voix.
- À éviter : un mot fort de plus de 6 caractères à la taille par défaut (il dépasse 900 px) ; baisser `taillePolice` ou couper le texte. À éviter aussi sur un fond de la même couleur que le texte.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `motFort` | texte | `"272"` | Le mot ou le chiffre mis en avant |
| `annotation` | texte | `"jours"` | Le petit mot manuscrit |
| `imageMotFort` | nombre entier | `0` | Image où apparaît le mot fort |
| `imageAnnotation` | nombre entier | `11` | Image où apparaît l'annotation (mettre une valeur plus petite que `imageMotFort` pour l'afficher en premier) |
| `position` | `"droite"` / `"centre"` / `"gauche"` | `"droite"` | Place de l'annotation sous le mot fort |
| `couleur` | couleur | `"#f8f181"` | Couleur du mot fort |
| `couleurAnnotation` | couleur | `"#f8f181"` | Couleur de l'annotation |
| `taillePolice` | nombre | `260` | Taille du mot fort en pixels ; l'annotation fait un peu plus de la moitié |

Polices : Rubik grasse et Great Vibes (Google Fonts), chargées par l'effet.

## Durée

45 images, soit 1,5 s à 30 images par seconde. Le mot fort apparaît à l'image 0, l'annotation à l'image 11, puis tout reste affiché jusqu'à la fin et disparaît d'un coup avec l'effet. Si on raccourcit l'effet, les apparitions trop tardives sont ramenées à la dernière image ; si on l'allonge, le texte reste simplement plus longtemps.

Loopable : non (le texte apparaît une fois puis reste fixe).

## Exemple d'appel

```tsx
import { MotFortAnnotation } from "./mot-fort-annotation.element";

<MotFortAnnotation
  from={30}
  durationInFrames={45}
  motFort="272"
  annotation="jours"
  imageAnnotation={11}
/>
```
