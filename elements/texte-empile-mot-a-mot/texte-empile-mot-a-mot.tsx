import type React from "react";
import { loadFont as chargerGreatVibes } from "@remotion/google-fonts/GreatVibes";
import { loadFont as chargerRubik } from "@remotion/google-fonts/Rubik";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";

// Polices : une grasse arrondie pour les mots, une manuscrite pour les mots entre _tirets bas_.
const { fontFamily: policeGrasse } = chargerRubik("normal", {
  weights: ["700"],
  subsets: ["latin", "latin-ext"],
});
const { fontFamily: policeManuscrite } = chargerGreatVibes("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});

type Mot = { texte: string; manuscrit: boolean; rang: number };

// « On saura | _si_ c'était » → lignes de mots, chacun avec son rang d'apparition.
// « | » passe à la ligne, « _mots_ » s'écrit en manuscrit.
const decouper = (texte: string): Mot[][] => {
  let rang = 0;
  return texte
    .split("|")
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne.length > 0)
    .map((ligne) => {
      const mots: Mot[] = [];
      for (const morceau of ligne.matchAll(/_([^_]+)_|(\S+)/g)) {
        const manuscrit = morceau[1] !== undefined;
        const contenu = (morceau[1] ?? morceau[2]).trim();
        for (const mot of contenu.split(/\s+/)) {
          if (mot.length > 0) {
            mots.push({ texte: mot, manuscrit, rang });
            rang++;
          }
        }
      }
      return mots;
    });
};

type TexteEmpileMotAMotProps = {
  readonly texte?: string;
  readonly imagesParMot?: number;
  readonly alignement?: "gauche" | "centre";
  readonly couleur?: string;
  readonly couleurManuscrit?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const TexteEmpileMotAMotInner = ({
  texte = "On saura | _si_ c'était | _la bonne_ idée",
  imagesParMot = 6,
  alignement = "gauche",
  couleur = "#f8f181",
  couleurManuscrit = "#f8f181",
  taillePolice = 100,
  style,
}: TexteEmpileMotAMotProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const lignes = decouper(texte);
  const nombreDeMots = lignes.reduce((total, ligne) => total + ligne.length, 0);

  // Si l'effet est raccourci, les mots arrivent plus vite pour être tous là avant la fin.
  const pas = Math.max(
    0,
    Math.min(
      imagesParMot,
      Math.floor((durationInFrames - 1) / Math.max(1, nombreDeMots - 1)),
    ),
  );

  return (
    <div
      style={{
        width: 900,
        height: 560,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: alignement === "centre" ? "center" : "flex-start",
        ...style,
      }}
    >
      {lignes.map((ligne, indexLigne) => (
        <div
          key={indexLigne}
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: alignement === "centre" ? "center" : "flex-start",
            columnGap: taillePolice * 0.26,
            flexWrap: "wrap",
            lineHeight: 1.15,
            // Une ligne qui commence en manuscrit décale la suite, comme une amorce.
            paddingLeft:
              alignement === "gauche" && indexLigne > 0 && ligne[0]?.manuscrit
                ? taillePolice * 0.05
                : 0,
          }}
        >
          {ligne.map((mot) => (
            <span
              key={mot.rang}
              style={{
                color: mot.manuscrit ? couleurManuscrit : couleur,
                fontFamily: mot.manuscrit ? policeManuscrite : policeGrasse,
                fontWeight: mot.manuscrit ? 400 : 700,
                fontSize: mot.manuscrit ? taillePolice * 1.4 : taillePolice,
                letterSpacing: mot.manuscrit ? 0 : taillePolice * -0.015,
                whiteSpace: "nowrap",
                // Les mots à venir gardent leur place : rien ne bouge quand ils arrivent.
                opacity: frame >= mot.rang * pas ? 1 : 0,
              }}
            >
              {mot.texte}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

export const TexteEmpileMotAMot = Interactive.create({
  Component: TexteEmpileMotAMotInner,
  schema: {
    texte: {
      type: "string",
      default: "On saura | _si_ c'était | _la bonne_ idée",
      description: "Texte : « | » pour aller à la ligne, _mots_ en manuscrit",
    },
    imagesParMot: {
      type: "number",
      default: 6,
      min: 0,
      integer: true,
      description: "Nombre d'images entre deux mots",
      hiddenFromList: true,
    },
    alignement: {
      type: "enum",
      variants: { gauche: {}, centre: {} },
      default: "gauche",
      description: "Alignement des lignes",
    },
    couleur: {
      type: "color",
      default: "#f8f181",
      description: "Couleur des mots en gras",
    },
    couleurManuscrit: {
      type: "color",
      default: "#f8f181",
      description: "Couleur des mots manuscrits",
    },
    taillePolice: {
      type: "number",
      default: 100,
      min: 40,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
  },
});
