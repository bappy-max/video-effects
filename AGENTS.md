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
  preview.mp4     l'aperçu rendu (ne pas l'écrire à la main ; il est committé)
medias/           fichiers d'exemple neutres (vidéos, photos) utilisés par les effets à médias
medias/sons/      fichiers des bruitages de la catégorie Sons (partie 4)
references/       vidéos de référence de la partie 3 (jamais committées)
kit-montage/      kit pour monter une vidéo avec les effets (voir kit-montage/README.md) ; hors du site
index.md          liste des effets, générée
llms.txt          liste des effets pour le site, générée
```

Les fichiers générés par `npm run sync` ne se modifient jamais à la main : `index.md`, `llms.txt`,
`elements/registry.ts`, `remotion/Root.tsx`, `remotion/components.ts`. La source, c'est la fiche `effect.md`.

Commandes :

| Commande | Rôle |
|---|---|
| `npm run sync` | relit les fiches, régénère les listes et les compositions d'aperçu |
| `npm run render-previews -- --element=<slug>` | rend `elements/<slug>/preview.mp4` (`--categorie=Sons` : toute une catégorie) |
| `npm run lint` | vérifie le code (règles des Elements, types) |
| `npm run build` | sync + site statique dans `build/client` |
| `npm run remotion:studio` | Studio Remotion avec un aperçu par effet |
| `npm run dev` | site en local |

## 1. Recette : ajouter un effet

Quand l'utilisateur demande d'ajouter un effet, suivre ces étapes dans l'ordre, sans en sauter.
`elements/compteur-anime/` est un exemple complet à imiter.

### Étape 1 — Créer le dossier

- Choisir un `slug` en minuscules, sans accents, mots séparés par des tirets : `titre-machine-a-ecrire`.
- Avant de créer quoi que ce soit, vérifier dans `index.md` qu'un effet équivalent n'existe pas déjà.
  Si oui, le signaler avant de continuer.
- Créer `elements/<slug>/`.

### Étape 2 — Écrire le composant `elements/<slug>/<slug>.tsx`

Règles obligatoires (le lint en vérifie une partie) :

- **Un seul fichier, un seul export** : `export const <NomPascal> = ...`, où `<NomPascal>` est le slug
  en PascalCase (`titre-machine-a-ecrire` → `TitreMachineAEcrire`). Aucun import depuis un autre
  fichier du dépôt : copier les petites fonctions utiles dans le fichier.
- **Toute l'animation se calcule à partir de `useCurrentFrame()`** : `interpolate()`, `spring()`, ou un
  calcul simple sur l'image (`Math.floor` pour un nombre de lettres, modulo pour un clignotement).
  Jamais de transition ou d'animation CSS, jamais de `Math.random()` (utiliser `random()` de Remotion).
- **Résister au raccourcissement** : lire `durationInFrames` avec `useVideoConfig()`, compter la sortie
  depuis la fin, et garder des plages `interpolate()` strictement croissantes même pour une durée de
  quelques images (séparer l'entrée et la sortie en deux `interpolate()`, borner avec `Math.min`/`Math.max`).
- **Pensé pour la vidéo** : texte grand (≥ 60 px en 1080×1920), formes simples, rien de cliquable.
- **Portable** : pas de style global, couleur de texte toujours définie sur l'effet, couleurs réglables
  par des props, pas de marque ni d'image propre à un projet.
- **Taille** : la plus petite boîte utile (largeur × hauteur fixes sur l'élément racine). Seuls les fonds
  remplissent tout le cadre (`width: "100%", height: "100%"`). Si le texte est un réglage, mesurer
  la longueur qui tient dans la boîte à la taille par défaut et l'écrire dans « À éviter » de la fiche.
- **Polices** : `Arial, Helvetica, sans-serif` convient quand le style de police importe peu. Dès qu'il
  compte (chasse fixe, manuscrite, condensée…), utiliser une Google Font : les polices système varient
  d'une machine à l'autre (Courier New, par exemple, est absente sous Linux et remplacée par une autre).
  Elle se charge dans le fichier avec `loadFont()` de `@remotion/google-fonts/<NomDeLaPolice>` et se
  déclare dans `dependances: @remotion/google-fonts`.
- **Médias (vidéo, photo, son de l'utilisateur)** : un effet qui affiche le média de l'utilisateur le
  reçoit par un réglage dont le nom finit par `Url` (`videoUrl`, `photoUrl`…), de type `asset` dans le
  schéma (`{ type: "asset", assetType: "video", default: undefined, description: "…" }`), **sans
  valeur par défaut écrite dans le code**, et n'affiche rien tant qu'il est vide. Pour l'aperçu et
  l'installation, l'effet utilise un **fichier d'exemple** du dossier `medias/`. Réutiliser d'abord
  ceux qui existent :
  - `exemple-video-1.mp4`, `exemple-video-2.mp4`, `exemple-video-3.mp4` : dégradés animés avec
    « VOTRE VIDÉO », « VOTRE 2E VIDÉO », « VOTRE 3E VIDÉO » ;
  - `exemple-personne.mp4` : une personne inventée, dessinée, immobile sur un quai au décor animé ;
  - `exemple-personne-detouree.png` : la même personne détourée (PNG transparent, même cadrage) ;
  - `exemple-fil-defilant.mp4` : un faux fil de cartes à gros titres qui défile ;
  - `exemple-objet-detoure.png` : une petite maison dessinée, détourée (PNG transparent, carré).

  Sinon en fabriquer un neutre (dégradé, formes simples, personnage dessiné), court et léger (moins
  de 1 Mo). **Jamais** une vidéo de référence ni une image tirée d'elle, une image trouvée sur
  Internet, une vraie personne, un logo ou une marque. Déclarer le lien dans la fiche avec la clé
  `medias`. Un `<Video>` ou un `<Img>` reçoit un `name` (« Vidéo », « Photo ») pour le Studio.
- **Noms et commentaires en français**, props comprises (`couleur`, `taillePolice`, `duree`…).

Choisir le mode d'installation :

- `component-owned-sequence` : effet calculé par le code ou piloté par des réglages : compteur, fond
  animé, particules, **texte découpé ou révélé par programme** (machine à écrire, lettres une à une).
  Envelopper le composant dans `Interactive.create({ Component, schema })` et l'exporter tel quel.
  Le composant interne accepte une prop `style` et l'applique à son élément racine. Le `schema` expose
  chaque réglage (`type` : `number`, `string`, `boolean`, `color`, `enum`… avec `default` et
  `description` en français ; `hiddenFromList` est obligatoire sur les `number`). Pour un fond plein
  cadre, ajouter `layout: "absolute-fill"` (le composant ne prend alors pas de `style`).
- `wrapped` (défaut) : effet fait de quelques calques fixes que l'on veut modifier séparément dans le
  Studio : bandeau nom + fonction, carton de titre qui glisse, étiquette. Chaque calque est un `<Interactive.Div name="Nom du calque">` avec son texte écrit en dur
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
| `categorie` | oui | reprendre une catégorie déjà présente dans `index.md` si elle convient ; sinon en créer une courte, au pluriel (`Textes`, `Fonds`, `Transitions`, `Habillage`…). `Sous-titres` est réservée aux styles de sous-titres |
| `tags` | oui | mots-clés séparés par des virgules, en minuscules : ce qu'on taperait pour le trouver |
| `description` | oui | une phrase : ce que fait l'effet |
| `duree` | oui | durée par défaut en images |
| `loopable` | oui | `oui` si la dernière image raccorde avec la première, sinon `non` |
| `largeur` / `hauteur` | oui | taille de l'élément racine en pixels ; `largeur: plein-cadre` pour un fond |
| `mode` | non | `wrapped` (défaut) ou `component-owned-sequence` |
| `fps` | non | `30` par défaut |
| `fond_apercu` | non | couleur du fond de l'aperçu, `#f4efe6` par défaut |
| `image_affiche` | non | numéro de l'image montrée quand l'aperçu ne joue pas (0 = première ; milieu de l'effet par défaut) |
| `format_apercu` | non | taille de l'aperçu, `1080x1920` par défaut |
| `props_initiales` | non | props écrites à l'installation, en JSON sur une ligne : `{"fin": 500}` |
| `dependances` | non | paquets Remotion nécessaires, séparés par des virgules : `@remotion/google-fonts` |
| `medias` | non | fichier d'exemple de chaque réglage média, séparés par des virgules : `videoUrl=exemple-video-1.mp4` (le fichier est dans `medias/`) |
| `sons` | non | bruitages de la catégorie Sons qui vont avec l'effet, séparés par des virgules : `son-tampon, son-pop-doux` |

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
| `<prop>` | nombre / nombre entier / texte / couleur / oui/non | `<valeur par défaut, écrite comme dans le code : 0, "texte", true>` | <à quoi il sert> |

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

Si l'effet a des médias, ajouter dans « Quand l'utiliser » une ligne **Médias** : l'installation
fournit le fichier d'exemple dans `public/<slug>/`, à remplacer par le sien dans le réglage `…Url`.
Dans le tableau, le type d'un réglage média est `vidéo` / `photo` / `son` et son défaut `aucun`.

Si l'effet fait un geste qui s'entend (un clic, une coche, un tampon, une transition, un texte qui
s'écrit…), choisir dans la catégorie Sons de `index.md` un ou deux bruitages qui vont avec et les
écrire dans la clé `sons`. S'il en manque un, le dire à l'utilisateur (partie 4).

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

Regarder l'aperçu avant de continuer, en écrivant les images **hors du dépôt** (dossier temporaire) :

- avec `ffmpeg` installé sur la machine, une planche de 12 images :
  `ffmpeg -v error -y -i elements/<slug>/preview.mp4 -vf "fps=4,scale=180:-2,tile=6x2" -frames:v 1 /tmp/<slug>-planche.png`
- sinon, image par image avec celui de Remotion (qui n'a pas les filtres `tile`, `fps`, `hstack`) :
  `npx remotion ffmpeg -ss <secondes> -i elements/<slug>/preview.mp4 -frames:v 1 /tmp/<slug>-<secondes>.png`

Vérifier que l'effet est lisible, centré, sans texte coupé, et que l'entrée et la sortie se voient.
L'aperçu est rendu à **mi-taille** (540×960) : un texte de 100 px y mesure 50 px. Corriger le composant si
besoin et rendre à nouveau. Si le Studio est ouvert, il se met à jour tout seul.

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
- Lui proposer de committer le dossier `elements/<slug>/` **avec son `preview.mp4`** (dans ce dépôt, les
  aperçus sont versionnés), ainsi que les fichiers régénérés (`index.md`, `llms.txt`,
  `elements/registry.ts`, `remotion/Root.tsx`, `remotion/components.ts`). `build/`, `public/previews/`
  et `references/` sont ignorés.
- **Ne jamais pousser sur GitHub ni publier le site sans son accord.**

Pour **modifier** un effet existant : changer le composant et/ou la fiche, puis refaire les étapes 4 à 6.

## 2. Utiliser la bibliothèque depuis un autre projet vidéo

Le projet vidéo doit être un projet Remotion (sinon en créer un avec `npx create-video@latest --blank`).

- Site de la bibliothèque : https://bappy-max.github.io/video-effects/
- Liste des effets pour les IA : https://bappy-max.github.io/video-effects/llms.txt
- Dépôt : https://github.com/bappy-max/video-effects (public)

1. **Lire la liste des effets** : https://bappy-max.github.io/video-effects/llms.txt, ou `index.md` à la racine de ce dépôt. Chaque ligne donne le nom, la description, les tags, la durée et si l'effet boucle.
2. **Choisir les effets** qui servent le script : chercher par tags, puis lire la section
   « Quand l'utiliser » de la fiche (`elements/<slug>/effect.md`, ou la page https://bappy-max.github.io/video-effects/elements/<slug>.md).
   Ne pas prendre un effet dont la fiche dit « À éviter » pour ce cas.
3. **Installer l'effet**, au choix :
   - depuis le site (le plus simple) :
     `npx remotion elements use https://bappy-max.github.io/video-effects/elements/<slug> --composition <id-de-composition> --yes`.
     La commande copie le code, installe les dépendances et place l'effet au début de la composition ;
   - à la main, depuis le dépôt : copier `elements/<slug>/<slug>.tsx` dans le projet sous
     `<slug>.element.tsx`, installer les paquets de `dependances` (`npx remotion add <paquet>`), puis
     importer le composant.
4. **Régler et placer l'effet** en suivant « Exemple d'appel » et le tableau « Réglages » de la fiche :
   `from` et `durationInFrames` pour le moment d'apparition, puis les réglages (texte, couleurs, valeurs).
   Le code copié appartient au projet : on peut l'adapter librement.
   **Si l'effet affiche une vidéo ou une photo** (clé `medias` de la fiche, section « Médias
   d'exemple » de la page) : l'installation télécharge un fichier d'exemple neutre dans
   `public/<slug>/`. Le remplacer par le média de l'utilisateur : copier son fichier dans `public/`
   et changer le réglage, par exemple `videoUrl={staticFile("ma-video.mp4")}`. Ne jamais livrer une
   vidéo qui montre encore l'exemple « VOTRE VIDÉO » ; si l'utilisateur n'a pas fourni son média, le
   lui demander. On peut ensuite supprimer `public/<slug>/`.
   **Exception, la catégorie Sons** : le fichier téléchargé est le bruitage lui-même ; le garder.
5. **Ajouter les bruitages** : pour chaque effet posé, regarder ses « Sons conseillés » (fiche et
   llms.txt), installer le son comme un effet et le placer à l'image de l'action. La fiche du son
   dit de combien d'images le démarrer plus tôt pour que son moment fort tombe sur l'action (un
   whoosh avant une coupe, par exemple). Deux sons au plus au même moment, et pas un son à chaque
   phrase.
6. Ouvrir le Studio du projet (`npx remotion studio`) et vérifier l'effet à l'endroit voulu.

Pour parcourir la bibliothèque directement dans le Studio d'un projet (menu Browse Elements) :
`npx remotion elements add-library https://bappy-max.github.io/video-effects/`.

## 3. Variante : ajouter un effet à partir d'une vidéo de référence

Quand l'utilisateur envoie une vidéo (mp4…) contenant un effet qu'il aime et demande de l'ajouter.
On **reconstruit** l'effet en l'observant : on reprend la technique d'animation (mouvement, rythme,
mise en page), jamais les éléments d'autrui. Logos, noms de marque, personnages, images ou vidéos
tournées, polices payantes : les remplacer par des éléments génériques et réglables (props, police
système ou Google Font). Le dire à l'utilisateur dans le tableau de l'étape B.

Il faut `ffmpeg` installé sur la machine (`brew install ffmpeg` sur Mac) : celui de
`npx remotion ffmpeg` ne sait pas faire les planches d'images.

Dossier de travail : `references/<slug>/` (ignoré par Git : **la vidéo de référence n'est jamais
committée**).

### Étape A — Isoler et mesurer

1. Si la vidéo contient plusieurs effets et que l'utilisateur n'a pas dit lequel, lui demander le
   moment voulu (secondes de début et de fin).
2. Découper l'extrait et lire ses caractéristiques :

   ```sh
   mkdir -p references/<slug>
   ffmpeg -v error -y -ss <début> -to <fin> -i <video> -an references/<slug>/extrait.mp4
   ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration -of default=nw=1 references/<slug>/extrait.mp4
   ```

3. Faire deux planches et les regarder :
   - vue d'ensemble, 12 images réparties sur l'extrait (`<f>` = 12 ÷ durée en secondes) :
     `ffmpeg -v error -y -i references/<slug>/extrait.mp4 -vf "fps=<f>,scale=240:-2,tile=6x2" -frames:v 1 references/<slug>/ensemble.png`
   - détail, chaque image de la première seconde du mouvement (`<t>` = son début), pour compter les
     images de chaque phase :
     `ffmpeg -v error -y -ss <t> -t 1 -i references/<slug>/extrait.mp4 -vf "scale=180:-2,tile=10x3" -frames:v 1 references/<slug>/detail.png`
4. Noter : les éléments à l'écran ; les phases (entrée, tenue, sortie) avec leur durée en images ;
   les déplacements en pixels ramenés à une vidéo 1080×1920 ; l'accélération (démarre vite, ralentit,
   rebondit, s'arrête net) ; les couleurs ; le style de police (sans serif grasse, serif, condensée,
   machine à écrire…) ; si l'effet boucle.

### Étape B — Tableau de correspondance

Montrer à l'utilisateur, avant de coder, un tableau court :

| Moment (images) | Ce qu'on voit dans la référence | Comment le reproduire |
|---|---|---|

suivi de la liste de ce qui sera remplacé (logo, police, image…) et des réglages prévus.
Si l'utilisateur est là, attendre son accord ; sinon continuer.

### Étape C — Construire avec la recette normale

Suivre les étapes 1 à 5 de la partie 1, avec la durée et le rythme mesurés. Dans la fiche, la section
« Quand l'utiliser » décrit l'effet pour lui-même ; ne pas citer la vidéo ni la marque d'origine.

### Étape D — Comparer et corriger

Mettre la référence au-dessus de la copie, avec le même nombre d'images (`<f>` = 8 ÷ durée de
chacune des deux vidéos, en secondes) :

```sh
ffmpeg -v error -y -i references/<slug>/extrait.mp4 -vf "fps=<f>,scale=180:-2,tile=8x1" -frames:v 1 references/<slug>/ref.png
ffmpeg -v error -y -i elements/<slug>/preview.mp4 -vf "fps=<f>,scale=180:-2,tile=8x1" -frames:v 1 references/<slug>/copie.png
ffmpeg -v error -y -i references/<slug>/ref.png -i references/<slug>/copie.png -filter_complex vstack references/<slug>/comparaison.png
```

Regarder chaque colonne, corriger le composant là où la copie s'écarte (timing, position, taille,
couleur), rendre à nouveau l'aperçu et recomparer. Trois tours au maximum, puis passer à l'étape 6 de
la partie 1 en envoyant aussi `comparaison.png`, et dire franchement ce qui est proche et ce qui ne
l'est pas.

## 4. Ajouter un son à la catégorie Sons

Un son est un effet comme les autres, de la catégorie `Sons` : il ne dessine rien et joue un fichier
de `medias/sons/`. `elements/son-pop-doux/` est l'exemple à imiter.

1. **Droits** : la bibliothèque est publique, chacun peut télécharger les fichiers. N'ajouter qu'un
   son généré par l'utilisateur (ElevenLabs, sur un compte qui permet de le réutiliser), synthétisé
   par code, ou sous licence libre (joindre alors le texte de la licence dans `medias/sons/`).
   **Jamais** un son extrait d'une vidéo de référence ou trouvé sur Internet sans licence.
2. **Fichier** : silence coupé avant et après (garder 5 à 10 ms avant l'attaque), fondu de sortie,
   crête à −3 dBFS, 48 kHz, mp3 192 kb/s, nom court en français sans accents :
   `medias/sons/<nom>.mp3`.
3. **Effet** : copier `elements/son-pop-doux/` en `elements/son-<nom>/`, renommer le fichier `.tsx`,
   le composant (`SonPopDoux` → `SonNom`) et le texte. Dans la fiche : `nom`, `tags` (commencer par
   `son, bruitage, sfx`, puis la famille et les mots qui l'appellent), `description` (« Bruitage :
   … »), `duree` = durée du son en images (arrondie au-dessus), `medias: sonUrl=sons/<nom>.mp3`.
   Dans « Quand l'utiliser », la ligne **Placement** : à combien d'images du début tombe le moment
   fort du son (le pic d'un whoosh, le claquement d'une porte), car l'effet démarre d'autant plus tôt.
4. **Volume** : la valeur par défaut de `volume` équilibre le son avec les autres. Rendre l'aperçu
   et l'écouter à côté de `son-pop-doux` (un détail), `son-tampon` (une action) et `son-impact-grave`
   (un son fort) ; ajuster `volume` dans le code **et** la fiche.
5. Ajouter le son dans la clé `sons` des effets visuels qui vont avec, puis suivre les étapes 4 à 6
   de la partie 1. L'aperçu d'un son est une carte avec sa forme d'onde, et il garde le son.
