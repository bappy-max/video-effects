---
slug: sous-titres-mot-surligne
nom: Sous-titres sobres, mot prononcé surligné
categorie: Sous-titres
tags: sous-titres, transcription, captions, karaoké, mot à mot, sobre, classique, capitales, contour, reel, tiktok, face caméra
description: Style de sous-titres calé sur la transcription de la voix : deux à quatre mots en capitales blanches cernées de noir, le mot prononcé en couleur.
duree: 90
fps: 30
loopable: non
largeur: 1000
hauteur: 320
mode: component-owned-sequence
fond_apercu: #4a5a6a
image_affiche: 40
dependances: @remotion/google-fonts, @remotion/captions
---

# Sous-titres sobres, mot prononcé surligné

Les sous-titres arrivent par petits groupes de deux à quatre mots, en capitales blanches très grasses cernées d'un contour noir. Le mot en train d'être prononcé passe en jaune, comme un karaoké. Chaque groupe apparaît avec une petite poussée. L'effet lit une transcription (`captions`, temps en millisecondes) : celle de Whisper, ou celle que le Studio génère quand on choisit ce style de sous-titres.

## Quand l'utiliser

- Sous-titrer une vidéo face caméra de façon lisible et sobre, sur n'importe quelle image (le contour noir garde le texte lisible sur un fond clair).
- Le style par défaut d'un montage quand on ne veut pas que les sous-titres prennent le dessus sur les effets.
- Régler `regroupement` sur le débit : 900 ms pour une voix normale, 600 pour une voix rapide, 0 pour un mot à la fois.
- À éviter : `regroupement` au-dessus de 1500 ms (plus de deux lignes à la taille par défaut) ; le mélanger avec « Sous-titres mot à mot multicolores » dans une même vidéo.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `captions` | transcription | une phrase d'exemple | Les mots et leurs temps (`text`, `startMs`, `endMs`, `timestampMs`, `confidence`), relatifs au début de l'effet ; une espace avant chaque mot sauf le premier |
| `regroupement` | nombre | `900` | Regroupement des mots en ms (0 : un mot à la fois) |
| `couleur` | couleur | `"#ffffff"` | Couleur des mots |
| `couleurActive` | couleur | `"#f8d77a"` | Couleur du mot prononcé |
| `majuscules` | oui/non | `true` | Écrire en capitales |
| `taillePolice` | nombre | `76` | Taille du texte en pixels |

## Durée

90 images, soit 3 s à 30 images par seconde, pour la phrase d'exemple. En vrai, donner à l'effet la durée de la vidéo sous-titrée : chaque groupe apparaît au début de son premier mot ; pendant un blanc de la voix, il disparaît 0,6 s après la fin du dernier mot.

Loopable : non (le texte se lit une fois).

## Exemple d'appel

```tsx
import type { Caption } from "@remotion/captions";
import { SousTitresMotSurligne } from "./sous-titres-mot-surligne.element";

// Transcription mot par mot (Whisper), temps relatifs au début de la vidéo.
const captions: Caption[] = [
  { text: "Le", startMs: 0, endMs: 200, timestampMs: null, confidence: null },
  { text: " loyer", startMs: 200, endMs: 600, timestampMs: null, confidence: null },
  { text: " est", startMs: 600, endMs: 750, timestampMs: null, confidence: null },
  { text: " payé", startMs: 750, endMs: 1200, timestampMs: null, confidence: null },
];

<SousTitresMotSurligne from={0} durationInFrames={45} captions={captions} style={{ position: "absolute", left: 40, top: 1250 }} />
```
