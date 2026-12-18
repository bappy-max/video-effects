---
slug: compteur-anime
nom: Compteur animé
categorie: Chiffres
tags: chiffre, compteur, nombre, montant, prix, statistique
description: Un nombre qui défile de sa valeur de départ à sa valeur finale, avec un texte avant et après (€, %, m²…).
duree: 90
fps: 30
loopable: non
largeur: 900
hauteur: 260
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 75
sons: son-compteur, son-tick
---

# Compteur animé

Un nombre qui défile rapidement puis ralentit jusqu'à sa valeur finale. Les milliers sont séparés par une espace et les décimales par une virgule, à la française.

## Quand l'utiliser

- Mettre en valeur un montant, un prix, un pourcentage ou une statistique au moment où la voix off le prononce.
- Montrer une progression (« de 0 à 1 250 € de loyer »).
- À éviter pour un nombre que le spectateur doit lire longtemps : le comptage attire l'œil sur la fin, pas sur le chemin.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `debut` | nombre | `0` | Valeur de départ |
| `fin` | nombre | `1250` | Valeur finale |
| `decimales` | nombre entier | `0` | Nombre de chiffres après la virgule |
| `prefixe` | texte | `""` | Texte avant le nombre, par exemple `"+"` |
| `suffixe` | texte | `" €"` | Texte après le nombre, par exemple `" %"` ou `" m²"` |
| `dureeComptage` | nombre entier | `60` | Durée du comptage en images (2 s à 30 i/s) ; le nombre reste ensuite fixe |
| `separateurMilliers` | oui/non | `true` | Espace entre les milliers (`12 500`) |
| `couleur` | couleur | `"#1f1f1f"` | Couleur du texte |
| `taillePolice` | nombre | `180` | Taille du texte en pixels |

## Durée

90 images, soit 3 s à 30 images par seconde : 2 s de comptage, 1 s de lecture. Apparition en 8 images et disparition sur les 10 dernières, qui suivent la fin de l'effet si on le raccourcit ou l'allonge.

Loopable : non (le nombre part de `debut` et s'arrête sur `fin`).

## Exemple d'appel

```tsx
import { CompteurAnime } from "./compteur-anime.element";

<CompteurAnime
  from={30}
  durationInFrames={90}
  debut={0}
  fin={12500}
  suffixe=" €"
  couleur="#174c3c"
/>
```
