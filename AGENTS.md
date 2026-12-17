# Video Effects — instructions pour les IA

Ce dépôt est une bibliothèque d'effets vidéo pour [Remotion](https://www.remotion.dev), au format
« Element Library ». Chaque effet est un composant React autonome que l'on copie dans un projet vidéo.
Les fiches et le site sont en français.

`CLAUDE.md` (Claude Code) et `AGENTS.md` (Codex et autres) ont **exactement le même contenu** :
toute modification de l'un doit être recopiée dans l'autre (`npm run sync` signale une différence).

## Organisation

```
elements/<slug>/
  <slug>.tsx      le composant (un seul fichier, un seul export)
  effect.md       la fiche : en-tête de métadonnées + texte en français
  preview.mp4     l'aperçu rendu (ne pas l'écrire à la main)
index.md          liste des effets, générée
llms.txt          liste des effets pour le site, générée
```

Les fichiers générés par `npm run sync` ne se modifient jamais à la main : `index.md`, `llms.txt`,
`elements/registry.ts`, `remotion/Root.tsx`, `remotion/components.ts`. La source, c'est la fiche `effect.md`.

Commandes :

| Commande | Rôle |
|---|---|
| `npm run sync` | relit les fiches, régénère les listes et les compositions d'aperçu |
| `npm run render-previews -- --element=<slug>` | rend `elements/<slug>/preview.mp4` |
| `npm run lint` | vérifie le code (règles des Elements, types) |
| `npm run build` | sync + site statique dans `build/client` |
| `npm run remotion:studio` | Studio Remotion avec un aperçu par effet |
| `npm run dev` | site en local |

## 1. Recette : ajouter un effet

Quand l'utilisateur demande d'ajouter un effet, suivre ces étapes dans l'ordre, sans en sauter.
`elements/compteur-anime/` est un exemple complet à imiter.

### Étape 1 — Créer le dossier

- Choisir un `slug` en minuscules, sans accents, mots séparés par des tirets : `titre-machine-a-ecrire`.
- Vérifier dans `index.md` qu'un effet équivalent n'existe pas déjà. Si oui, le signaler avant de continuer.
- Créer `elements/<slug>/`.

### Étape 2 — Écrire le composant `elements/<slug>/<slug>.tsx`

Règles obligatoires (le lint en vérifie une partie) :

- **Un seul fichier, un seul export** : `export const <NomPascal> = ...`, où `<NomPascal>` est le slug
  en PascalCase (`titre-machine-a-ecrire` → `TitreMachineAEcrire`). Aucun import depuis un autre
  fichier du dépôt : copier les petites fonctions utiles dans le fichier.
- **Toute l'animation passe par `useCurrentFrame()`** et `interpolate()` / `spring()`.
  Jamais de transition ou d'animation CSS, jamais de `Math.random()` (utiliser `random()` de Remotion).
- **Résister au raccourcissement** : lire `durationInFrames` avec `useVideoConfig()`, compter la sortie
  depuis la fin, et garder des plages `interpolate()` strictement croissantes même pour une durée de
  quelques images (séparer l'entrée et la sortie en deux `interpolate()`, borner avec `Math.min`/`Math.max`).
- **Pensé pour la vidéo** : texte grand (≥ 60 px en 1080×1920), formes simples, rien de cliquable.
- **Portable** : pas de style global, couleur de texte toujours définie sur l'effet, couleurs réglables
  par des props, pas de marque ni d'image propre à un projet.
- **Taille** : la plus petite boîte utile (largeur × hauteur fixes sur l'élément racine). Seuls les fonds
  remplissent tout le cadre (`width: "100%", height: "100%"`).
- **Polices** : police système (`Arial, Helvetica, sans-serif`…) de préférence. Une Google Font se charge
  dans le fichier avec `@remotion/google-fonts` et se déclare dans `dependances` (voir la fiche).
- **Fichiers (images, sons)** : pas encore gérés par le build. Ne pas en utiliser ; si l'effet en a
  besoin, le dire à l'utilisateur avant de commencer.
- **Noms et commentaires en français**, props comprises (`couleur`, `taillePolice`, `duree`…).

Choisir le mode d'installation :

- `component-owned-sequence` : effet généré ou piloté par des réglages (compteur, fond animé, particules).
  Envelopper le composant dans `Interactive.create({ Component, schema })` et l'exporter tel quel.
  Le composant interne accepte une prop `style` et l'applique à son élément racine. Le `schema` expose
  chaque réglage (`type` : `number`, `string`, `boolean`, `color`, `enum`… avec `default` et
  `description` en français ; `hiddenFromList` est obligatoire sur les `number`). Pour un fond plein
  cadre, ajouter `layout: "absolute-fill"` (le composant ne prend alors pas de `style`).
- `wrapped` (défaut) : effet fait de calques que l'on veut modifier séparément dans le Studio (titre,
  bandeau). Chaque calque est un `<Interactive.Div name="Nom du calque">` avec son texte écrit en dur
  à l'intérieur, des styles écrits directement dans l'objet `style` (pas de variables, pas de `...`),
  des animations en `interpolate()` directement sur la propriété, et `scale` / `translate` / `rotate`
  plutôt que `transform`. Animer les calques, jamais l'élément racine.

### Étape 3 — Écrire la fiche `elements/<slug>/effect.md`

Un en-tête entre deux lignes `---`, une information par ligne au format `cle: valeur` (une seule ligne
chacune, pas de guillemets, pas de commentaires), puis le texte de la fiche.

| Clé | Obligatoire | Valeur |
|---|---|---|
| `slug` | oui | identique au nom du dossier |
| `nom` | oui | nom affiché, en français (`Titre machine à écrire`) |
| `categorie` | oui | une catégorie existante de `index.md` si elle convient (`Chiffres`, `Textes`, `Fonds`, `Transitions`, `Habillage`…). `Sous-titres` est réservée aux styles de sous-titres |
| `tags` | oui | mots-clés séparés par des virgules, en minuscules : ce qu'on taperait pour le trouver |
| `description` | oui | une phrase : ce que fait l'effet |
| `duree` | oui | durée par défaut en images |
| `loopable` | oui | `oui` si la dernière image raccorde avec la première, sinon `non` |
| `largeur` / `hauteur` | oui | taille de l'élément racine en pixels ; `largeur: plein-cadre` pour un fond |
| `mode` | non | `wrapped` (défaut) ou `component-owned-sequence` |
| `fps` | non | `30` par défaut |
| `fond_apercu` | non | couleur du fond de l'aperçu, `#f4efe6` par défaut |
| `image_affiche` | non | image montrée quand l'aperçu ne joue pas (milieu de l'effet par défaut) |
| `format_apercu` | non | taille de l'aperçu, `1080x1920` par défaut |
| `props_initiales` | non | props écrites à l'installation, en JSON sur une ligne : `{"fin": 500}` |
| `dependances` | non | paquets Remotion nécessaires, séparés par des virgules : `@remotion/google-fonts` |

Puis le texte, avec exactement ces sections :

````markdown
# <nom>

<Une ou deux phrases : ce que l'on voit à l'écran.>

## Quand l'utiliser

- <cas d'usage concret>
- <cas d'usage concret>
- À éviter : <quand ne pas l'utiliser>

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `<prop>` | nombre / texte / couleur / oui/non | `<valeur par défaut du code>` | <à quoi il sert> |

## Durée

<durée par défaut en images et en secondes, découpage (entrée, tenue, sortie), comportement si on
raccourcit ou rallonge l'effet.>

Loopable : <oui / non, et pourquoi>.

## Exemple d'appel

```tsx
import { <NomPascal> } from "./<slug>.element";

<<NomPascal> from={30} durationInFrames={<duree>} <réglages utiles> />
```
````

Les valeurs par défaut de la fiche doivent être **exactement** celles du code. En mode `wrapped`,
l'exemple d'appel place l'effet dans une `<Sequence from={30} durationInFrames={...}>`.

### Étape 4 — Synchroniser et rendre l'aperçu

```sh
npm run sync
npm run render-previews -- --element=<slug>
```

`npm run sync` affiche une erreur en français si la fiche est incomplète : la corriger et relancer.
Si le rendu échoue en téléchargeant un navigateur (session cloud sans accès à remotion.media), relancer
avec le Chromium déjà installé, par exemple :
`npm run render-previews -- --element=<slug> --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.

Regarder l'aperçu avant de continuer : extraire quelques images (début, milieu, fin) avec
`npx remotion ffmpeg -ss <secondes> -i elements/<slug>/preview.mp4 -frames:v 1 <fichier>.png`
et vérifier que l'effet est lisible, centré, sans texte coupé. Corriger le composant si besoin et
rendre à nouveau.

### Étape 5 — Vérifier et reconstruire

```sh
npm run lint
npm run build
```

Les deux doivent passer sans erreur ni avertissement sur le nouvel effet. Vérifier ensuite que l'effet
apparaît dans `index.md` et `llms.txt`.

### Étape 6 — Montrer le résultat à l'utilisateur

- Lui envoyer `elements/<slug>/preview.mp4` et la fiche `effect.md`.
- Résumer en quelques lignes : nom, catégorie, tags, réglages principaux, durée, loopable.
- Lui proposer de committer. **Ne jamais pousser sur GitHub ni publier le site sans son accord.**
- Ne pas committer `build/` ni `public/previews/` (déjà ignorés).

Pour **modifier** un effet existant : changer le composant et/ou la fiche, puis refaire les étapes 4 à 6.

## 2. Utiliser la bibliothèque depuis un autre projet vidéo

Le projet vidéo doit être un projet Remotion (sinon en créer un avec `npx create-video@latest --blank`).

1. **Lire la liste des effets** : `llms.txt` sur le site de la bibliothèque, ou `index.md` à la racine
   de ce dépôt. Chaque ligne donne le nom, la description, les tags, la durée et si l'effet boucle.
2. **Choisir les effets** qui servent le script : chercher par tags, puis lire la section
   « Quand l'utiliser » de la fiche (`elements/<slug>/effect.md`, ou la page `/elements/<slug>.md` du site).
   Ne pas prendre un effet dont la fiche dit « À éviter » pour ce cas.
3. **Installer l'effet**, au choix :
   - depuis le site (le plus simple) :
     `npx remotion elements use <adresse-du-site>/elements/<slug> --composition <id-de-composition> --yes`.
     La commande copie le code, installe les dépendances et place l'effet au début de la composition ;
   - à la main, depuis le dépôt : copier `elements/<slug>/<slug>.tsx` dans le projet sous
     `<slug>.element.tsx`, installer les paquets de `dependances` (`npx remotion add <paquet>`), puis
     importer le composant.
4. **Régler et placer l'effet** en suivant « Exemple d'appel » et le tableau « Réglages » de la fiche :
   `from` et `durationInFrames` pour le moment d'apparition, puis les réglages (texte, couleurs, valeurs).
   Le code copié appartient au projet : on peut l'adapter librement.
5. Ouvrir le Studio du projet (`npx remotion studio`) et vérifier l'effet à l'endroit voulu.
