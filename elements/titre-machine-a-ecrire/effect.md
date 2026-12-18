---
slug: titre-machine-a-ecrire
nom: Titre machine à écrire
categorie: Textes
tags: titre, texte, machine à écrire, dactylo, frappe, lettre par lettre, curseur, typewriter
description: Un titre qui s'écrit lettre par lettre, façon machine à écrire, avec un curseur qui clignote à la fin.
duree: 90
fps: 30
loopable: non
largeur: 960
hauteur: 300
mode: component-owned-sequence
fond_apercu: #f4efe6
image_affiche: 70
sons: son-key, son-clavier
---

# Titre machine à écrire

Les lettres du titre apparaissent une à une, en police à chasse fixe, derrière un curseur vertical qui clignote une fois le titre écrit. Le texte est placé dès le départ, si bien que les lignes ne sautent pas pendant la frappe, puis tout disparaît en fondu.

## Quand l'utiliser

- Ouvrir une vidéo ou un chapitre avec un titre court, au moment où la voix off l'annonce.
- Donner un ton « dossier », « enquête » ou « note écrite » à une phrase clé.
- À éviter : un texte long (plus de deux lignes, soit environ 30 caractères à la taille par défaut), la frappe devient lente et le spectateur décroche ; préférer un titre qui apparaît d'un bloc.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"Tout commence ici."` | Texte du titre |
| `imagesParLettre` | nombre entier | `3` | Nombre d'images entre deux lettres (3 = 10 lettres par seconde à 30 i/s) ; plus petit = frappe plus rapide |
| `curseur` | oui/non | `true` | Afficher le curseur vertical |
| `couleur` | couleur | `"#1f1f1f"` | Couleur du texte et du curseur |
| `taillePolice` | nombre | `100` | Taille du texte en pixels |

## Durée

90 images, soit 3 s à 30 images par seconde : avec le texte par défaut (18 lettres), 54 images de frappe (1,8 s), 26 images de tenue avec le curseur qui clignote, puis 10 images de disparition en fondu. La durée de frappe dépend de la longueur du texte (lettres × `imagesParLettre`). Si on raccourcit l'effet, la frappe accélère pour finir avant le fondu ; si on l'allonge, la tenue s'allonge.

Loopable : non (le titre part de rien et finit écrit, puis disparaît).

## Exemple d'appel

```tsx
import { TitreMachineAEcrire } from "./titre-machine-a-ecrire.element";

<TitreMachineAEcrire
  from={30}
  durationInFrames={90}
  texte="Le bail, mode d'emploi"
  imagesParLettre={2}
  couleur="#174c3c"
/>
```
