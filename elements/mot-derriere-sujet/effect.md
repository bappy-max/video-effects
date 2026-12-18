---
slug: mot-derriere-sujet
nom: Mot derrière un sujet détouré
categorie: Textes
tags: texte derrière, détourage, collage, sujet, personne, photo détourée, profondeur, mot géant, titre, magazine
description: Un sujet détouré posé en bas de l'écran, un mot géant qui apparaît derrière lui et un petit texte devant.
duree: 60
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
fond_apercu: #fbf3d5
image_affiche: 30
dependances: @remotion/google-fonts
medias: photoUrl=exemple-personne-detouree.png
sons: son-whoosh-doux
---

# Mot derrière un sujet détouré

Une personne (ou un objet) détourée est posée en bas de l'écran. Un petit texte s'affiche en haut à gauche, puis un mot géant apparaît d'un coup **derrière** le sujet : on ne lit que ses bords, ce qui donne de la profondeur, façon couverture de magazine.

## Quand l'utiliser

- Sur un fond uni ou à motif (à combiner avec « Fond à motif »), pour une phrase clé : « Elle va / partir », « Il a tout / quitté ».
- Présenter une personne ou un produit avec un titre qui ne la cache pas.
- **Médias** : l'installation fournit un sujet détouré d'exemple (`public/mot-derriere-sujet/exemple-personne-detouree.png`) ; le remplacer dans le réglage `photoUrl`. Le PNG transparent se fabrique avec remove.bg, CapCut, Canva ou l'outil « Copier le sujet » de l'iPhone ; le sujet doit toucher le bas de l'image.
- À éviter : un mot de plus de 6 caractères à la taille par défaut (il dépasse l'écran ; réduire `taillePolice`) ; un sujet trop large, qui cache tout le mot.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `photoUrl` | photo | aucun (exemple fourni à l'installation) | Le sujet détouré, en PNG transparent |
| `mot` | texte | `"partir"` | Le gros mot qui passe derrière le sujet |
| `petitTexte` | texte | `"Elle va"` | Le petit texte posé devant, au-dessus du mot (vide : aucun) |
| `couleur` | couleur | `"#8c0a2e"` | Couleur des textes |
| `taillePolice` | nombre | `300` | Taille du gros mot en pixels |
| `hauteurMot` | nombre | `0.42` | Hauteur du mot dans l'image, de 0 (en haut) à 1 (en bas) |
| `echelle` | nombre | `0.85` | Taille de la photo par rapport à l'écran, posée en bas et centrée |
| `imageMot` | nombre entier | `10` | Image où le gros mot apparaît |
| `imagePetitTexte` | nombre entier | `0` | Image où le petit texte apparaît |

## Durée

60 images, soit 2 s à 30 images par seconde : la photo et le petit texte sont là dès le début, le gros mot arrive à l'image 10, puis tout reste jusqu'à la fin et disparaît avec l'effet. Si on raccourcit l'effet, les textes apparaissent au plus tard sur la dernière image.

Loopable : non (le mot apparaît une fois).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { MotDerriereSujet } from "./mot-derriere-sujet.element";

<MotDerriereSujet
  from={0}
  durationInFrames={60}
  photoUrl={staticFile("mon-sujet-detoure.png")}
  petitTexte="Il a tout"
  mot="lâché"
/>
```
