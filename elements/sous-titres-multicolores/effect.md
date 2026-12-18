---
slug: sous-titres-multicolores
nom: Sous-titres mot à mot multicolores
categorie: Sous-titres
tags: sous-titres, mot à mot, karaoké, texte, multicolore, manuscrit, reel, tiktok, dynamique, voix off
description: Un mot à la fois au centre de l'écran, en grosses lettres larges, avec des mots en couleur et des mots manuscrits pour le rythme.
duree: 90
fps: 30
loopable: non
largeur: 1000
hauteur: 240
mode: component-owned-sequence
fond_apercu: #3b3f4a
image_affiche: 40
dependances: @remotion/google-fonts
---

# Sous-titres mot à mot multicolores

Les mots de la voix off s'affichent un par un, d'un coup, au centre de l'écran : la plupart en lettres très larges et grasses jaune beurre, certains en rose ou en cyan, d'autres en écriture manuscrite fine en capitales espacées. Le changement de couleur et de police donne le rythme.

## Quand l'utiliser

- Sous-titrer une voix off rapide de Reel ou de TikTok, mot par mot.
- Mettre en valeur les mots clés : `*mot*` en 2ᵉ couleur, `#mot#` en 3ᵉ couleur, `_mot_` en manuscrit. Deux mots qui vont ensemble s'écrivent entre crochets : `[à l'autre]`.
- Caler `imagesParMot` sur le débit : 8 images (0,27 s) pour une voix rapide, 12 pour une voix posée. Pour suivre exactement la voix, découper le texte en plusieurs effets placés au bon moment.
- À éviter : un mot de plus de 12 lettres à la taille par défaut (il dépasse la boîte de 1000 px ; réduire `taillePolice`) ; une phrase entière entre crochets.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"Elle a *toujours* rêvé de _partir_ [à l'autre] #bout# du monde"` | Le texte, lu un mot à la fois. `*mot*` : 2ᵉ couleur ; `#mot#` : 3ᵉ couleur ; `_mot_` : manuscrit ; `[deux mots]` : ensemble |
| `imagesParMot` | nombre entier | `8` | Images par mot |
| `couleur` | couleur | `"#f8d77a"` | Couleur des mots normaux |
| `couleur2` | couleur | `"#f49ac1"` | Couleur des `*mots*` |
| `couleur3` | couleur | `"#8ee8f0"` | Couleur des `#mots#` |
| `couleurManuscrit` | couleur | `"#ffffff"` | Couleur des `_mots_` manuscrits |
| `taillePolice` | nombre | `84` | Taille du texte en pixels |
| `ombre` | oui/non | `true` | Ombre douce sous les mots, pour la lisibilité sur une vidéo |

## Durée

90 images, soit 3 s à 30 images par seconde : chaque mot reste 8 images, sans transition, et le dernier reste jusqu'à la fin. Si on raccourcit l'effet, les mots défilent plus vite pour que le dernier soit lu ; si on le rallonge, le dernier mot reste plus longtemps.

Loopable : non (le texte se lit une fois).

## Exemple d'appel

```tsx
import { SousTitresMulticolores } from "./sous-titres-multicolores.element";

<SousTitresMulticolores from={30} durationInFrames={90} texte="Le loyer est *enfin* _payé_" style={{ position: "absolute", left: 40, top: 1300 }} />
```
