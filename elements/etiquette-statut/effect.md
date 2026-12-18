---
slug: etiquette-statut
nom: Étiquette de statut
categorie: Habillage
tags: étiquette, statut, payé, vu, envoyé, validé, coche, badge, confirmation, message
description: Une étiquette blanche surgit avec un rebond, son icône (coche, croix, horloge, envoi) se dessine devant un mot court.
duree: 45
fps: 30
loopable: non
largeur: 480
hauteur: 180
mode: component-owned-sequence
fond_apercu: #3d4f63
image_affiche: 20
dependances: @remotion/google-fonts
sons: son-tampon, son-pop-doux
---

# Étiquette de statut

Une étiquette blanche aux coins arrondis surgit avec un petit rebond ; l'icône se dessine comme au stylo, suivie d'un mot court : « ✓ Payé », « ✓ Vu », « ✕ Refusé », « En attente ».

## Quand l'utiliser

- Confirmer un état au moment où la voix le dit : loyer payé, message vu, dossier envoyé, demande refusée.
- Sur une capture d'écran ou une vidéo de téléphone, pour souligner la réponse attendue.
- Icônes : `coche` (validé), `croix` (refusé), `horloge` (en attente), `envoi` (envoyé).
- À éviter : un texte de plus de 10 caractères à la taille par défaut (il dépasse la boîte) ; plusieurs étiquettes à la fois.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `texte` | texte | `"Payé"` | Texte de l'étiquette |
| `icone` | `"coche"` / `"croix"` / `"horloge"` / `"envoi"` | `"coche"` | Icône devant le texte |
| `couleurFond` | couleur | `"#ffffff"` | Couleur du fond de l'étiquette |
| `couleurTexte` | couleur | `"#4a4f57"` | Couleur du texte |
| `couleurIcone` | couleur | `"#2f9e6e"` | Couleur de l'icône |
| `taillePolice` | nombre | `96` | Taille du texte en pixels |

## Durée

45 images, soit 1,5 s à 30 images par seconde : l'étiquette surgit en 8 images environ, l'icône se dessine entre les images 3 et 9, puis tout reste jusqu'à la fin et disparaît avec l'effet.

Loopable : non (l'étiquette apparaît une fois).

## Exemple d'appel

```tsx
import { EtiquetteStatut } from "./etiquette-statut.element";

<EtiquetteStatut from={30} durationInFrames={45} texte="Vu" couleurIcone="#8a8f98" />
```
