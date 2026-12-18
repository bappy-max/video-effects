---
slug: sous-titres-multicolores
nom: Sous-titres mot à mot multicolores
categorie: Sous-titres
tags: sous-titres, transcription, captions, mot à mot, karaoké, texte, multicolore, manuscrit, reel, tiktok, dynamique, voix off
description: Style de sous-titres calé sur la transcription de la voix : un mot à la fois au centre, en grosses lettres larges, avec des mots en couleur et des mots manuscrits pour le rythme.
duree: 90
fps: 30
loopable: non
largeur: 1000
hauteur: 240
mode: component-owned-sequence
fond_apercu: #3b3f4a
image_affiche: 40
dependances: @remotion/google-fonts, @remotion/captions
---

# Sous-titres mot à mot multicolores

Les mots de la voix s'affichent un par un, d'un coup, au moment où ils sont prononcés : la plupart en lettres très larges et grasses jaune beurre, certains en rose ou en cyan, d'autres en écriture manuscrite fine en capitales espacées. Le changement de couleur et de police donne le rythme. L'effet lit une transcription (`captions`, temps en millisecondes) : celle de Whisper, ou celle que le Studio génère quand on choisit ce style de sous-titres.

## Quand l'utiliser

- Sous-titrer une voix face caméra ou une voix off rapide de Reel ou de TikTok, mot par mot.
- Mettre en valeur les mots clés en modifiant le texte des mots dans la transcription : `*mot*` en 2ᵉ couleur, `#mot#` en 3ᵉ couleur, `_mot_` en manuscrit. Un mot clé sur cinq environ, sinon l'effet s'use.
- Afficher plusieurs mots ensemble : `regroupement` à 600–1200 ms (les mots prononcés dans cet intervalle restent ensemble).
- À éviter : un mot de plus de 12 lettres à la taille par défaut (il dépasse la boîte de 1000 px ; réduire `taillePolice`) ; un `regroupement` au-dessus de 1500 ms (plus de deux lignes).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `captions` | transcription | une phrase d'exemple | Les mots et leurs temps (`text`, `startMs`, `endMs`, `timestampMs`, `confidence`), relatifs au début de l'effet ; une espace avant chaque mot sauf le premier |
| `regroupement` | nombre | `0` | Regroupement des mots en ms (0 : un mot à la fois) |
| `couleur` | couleur | `"#f8d77a"` | Couleur des mots normaux |
| `couleur2` | couleur | `"#f49ac1"` | Couleur des `*mots*` |
| `couleur3` | couleur | `"#8ee8f0"` | Couleur des `#mots#` |
| `couleurManuscrit` | couleur | `"#ffffff"` | Couleur des `_mots_` manuscrits |
| `taillePolice` | nombre | `84` | Taille du texte en pixels |
| `ombre` | oui/non | `true` | Ombre douce sous les mots, pour la lisibilité sur une vidéo |

## Durée

90 images, soit 3 s à 30 images par seconde, pour la phrase d'exemple. En vrai, donner à l'effet la durée de la vidéo sous-titrée : chaque mot apparaît à son `startMs` et reste jusqu'au mot suivant ; pendant un blanc de la voix, il disparaît 0,6 s après la fin du mot. La ponctuation de fin de mot est retirée.

Loopable : non (le texte se lit une fois).

## Exemple d'appel

```tsx
import type { Caption } from "@remotion/captions";
import { SousTitresMulticolores } from "./sous-titres-multicolores.element";

// Transcription mot par mot (Whisper), temps relatifs au début de la vidéo.
const captions: Caption[] = [
  { text: "Le", startMs: 0, endMs: 200, timestampMs: null, confidence: null },
  { text: " loyer", startMs: 200, endMs: 600, timestampMs: null, confidence: null },
  { text: " est", startMs: 600, endMs: 750, timestampMs: null, confidence: null },
  { text: " *enfin*", startMs: 750, endMs: 1150, timestampMs: null, confidence: null },
  { text: " _payé_", startMs: 1150, endMs: 1600, timestampMs: null, confidence: null },
];

<SousTitresMulticolores from={0} durationInFrames={60} captions={captions} style={{ position: "absolute", left: 40, top: 1300 }} />
```
