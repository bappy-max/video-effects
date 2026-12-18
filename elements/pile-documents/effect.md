---
slug: pile-documents
nom: Pile de documents qui s'accumulent
categorie: Habillage
tags: documents, papiers, pile, accumulation, quittances, factures, relances, paperasse, administratif, cartes
description: Des documents blancs arrivent un à un de chaque côté, en biais, et s'empilent jusqu'à recouvrir l'écran.
duree: 60
fps: 30
loopable: non
largeur: 900
hauteur: 1200
mode: component-owned-sequence
fond_apercu: #c47a5a
image_affiche: 40
dependances: @remotion/google-fonts
sons: son-feuille-glisse, son-papier
---

# Pile de documents qui s'accumulent

Des feuilles blanches génériques (une étiquette de couleur, un titre, des lignes grises) arrivent tour à tour de la gauche et de la droite, avec un petit rebond, et se posent en biais les unes sur les autres jusqu'à former une pile qui cache presque tout l'écran.

## Quand l'utiliser

- Montrer la paperasse qui s'accumule : quittances, relances, factures, avis d'échéance (« et chaque mois, ça recommence… »).
- Illustrer une surcharge : candidatures envoyées, mails à traiter, dossiers en attente.
- Écrire dans `titres` un titre par document : il y a autant de documents que de titres.
- À éviter : des titres de plus de 25 caractères (ils passent sur trois lignes) ; plus de 8 documents.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `titres` | texte | `"Quittance de loyer \| Avis d'échéance \| Relance \| Facture d'eau \| Quittance de loyer \| Révision du loyer"` | Titres des documents, séparés par « \| » (un document par titre) |
| `imagesParDocument` | nombre entier | `5` | Images entre l'arrivée de deux documents |
| `couleurEtiquette` | couleur | `"#2f9e6e"` | Couleur de l'étiquette en haut des documents |
| `etiquette` | texte | `"Mai 2025"` | Texte de l'étiquette |
| `inclinaison` | nombre | `14` | Inclinaison maximale des documents en degrés |
| `graine` | texte | `"pile"` | Changer ce mot change la place des documents |

## Durée

60 images, soit 2 s à 30 images par seconde : un document arrive toutes les 5 images, les 6 sont posés vers l'image 35, puis la pile reste jusqu'à la fin et disparaît avec l'effet. Si on raccourcit l'effet, les documents arrivent plus vite.

Loopable : non (la pile se forme une fois).

## Exemple d'appel

```tsx
import { PileDocuments } from "./pile-documents.element";

<PileDocuments from={30} durationInFrames={60} titres="Relance | Relance | Mise en demeure" couleurEtiquette="#d64545" etiquette="Impayé" />
```
