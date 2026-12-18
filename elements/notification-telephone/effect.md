---
slug: notification-telephone
nom: Notification de téléphone
categorie: Habillage
tags: notification, téléphone, smartphone, message, alerte, bannière, virement, paiement, loyer, sms
description: Une bannière de notification générique qui descend du haut avec un léger rebond, puis remonte.
duree: 75
fps: 30
loopable: non
largeur: 960
hauteur: 220
mode: component-owned-sequence
fond_apercu: #4c010e
image_affiche: 35
dependances: @remotion/google-fonts
sons: son-notif, son-vibreur
---

# Notification de téléphone

Une bannière blanche aux coins très arrondis, avec une icône de couleur, le nom de l'application, un titre et une ligne de message, descend du haut avec un petit rebond comme une vraie notification, reste affichée, puis remonte. Elle ne reprend le style d'aucun téléphone ni d'aucune application réelle.

## Quand l'utiliser

- Illustrer un événement qui arrive sur le téléphone : loyer reçu, message du locataire, rappel d'échéance.
- En haut de l'écran, par-dessus une vidéo ou un fond, au moment où la voix annonce l'événement.
- Version `sombre` sur une vidéo très claire, pour que la bannière ressorte.
- À éviter : un titre de plus de 32 caractères ou un message de plus de 38 caractères (ils sont coupés par « … ») ; le nom ou le logo d'une vraie banque ou application.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `application` | texte | `"Banque"` | Nom de l'application, en petit au-dessus |
| `titre` | texte | `"Loyer reçu"` | Titre de la notification |
| `message` | texte | `"Virement de 850,00 € de Julie Martin"` | Texte de la notification, sur une ligne |
| `heure` | texte | `"maintenant"` | Heure affichée à droite |
| `lettreIcone` | texte | `"€"` | Lettre ou symbole dans l'icône |
| `couleurIcone` | couleur | `"#2f9e6e"` | Couleur de l'icône |
| `theme` | `"clair"` / `"sombre"` | `"clair"` | Notification claire ou sombre |

## Durée

75 images, soit 2,5 s à 30 images par seconde : la bannière descend avec un rebond en une quinzaine d'images, reste affichée, puis remonte sur les 14 dernières images. Si on rallonge l'effet, elle reste affichée plus longtemps ; si on le raccourcit à moins de 30 images, l'entrée n'a pas le temps de finir.

Loopable : non (elle entre et sort une fois).

## Exemple d'appel

```tsx
import { NotificationTelephone } from "./notification-telephone.element";

<NotificationTelephone from={30} durationInFrames={75} titre="Loyer reçu" message="Virement de 720,00 € de Paul Durand" style={{ position: "absolute", top: 80, left: 60 }} />
```
