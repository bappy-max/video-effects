import type React from "react";
import { loadFont as chargerIndieFlower } from "@remotion/google-fonts/IndieFlower";
import { loadFont as chargerUnbounded } from "@remotion/google-fonts/Unbounded";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: policeGrasse } = chargerUnbounded("normal", {
  weights: ["800"],
  subsets: ["latin", "latin-ext"],
});
const { fontFamily: policeManuscrite } = chargerIndieFlower("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});

type Style = "normal" | "couleur2" | "couleur3" | "manuscrit";
type Morceau = { readonly texte: string; readonly style: Style };

// Découpe le texte : un morceau par mot, ou par groupe entre crochets « [finir par] ».
// Marques : *mot* → 2ᵉ couleur, #mot# → 3ᵉ couleur, _mot_ → manuscrit.
const decouper = (texte: string): Morceau[] =>
  (texte.match(/\[[^\]]+\]|\S+/g) ?? []).map((brut) => {
    const groupe = brut.startsWith("[") ? brut.slice(1, -1) : brut;
    const marque = groupe.match(/^([*#_])(.+)\1$/);
    const style: Style = !marque
      ? "normal"
      : marque[1] === "*"
        ? "couleur2"
        : marque[1] === "#"
          ? "couleur3"
          : "manuscrit";
    return { texte: marque ? marque[2] : groupe, style };
  });

type SousTitresMulticoloresProps = {
  readonly texte?: string;
  readonly imagesParMot?: number;
  readonly couleur?: string;
  readonly couleur2?: string;
  readonly couleur3?: string;
  readonly couleurManuscrit?: string;
  readonly taillePolice?: number;
  readonly ombre?: boolean;
  readonly style?: React.CSSProperties;
};

const SousTitresMulticoloresInner = ({
  texte = "Elle a *toujours* rêvé de _partir_ [à l'autre] #bout# du monde",
  imagesParMot = 8,
  couleur = "#f8d77a",
  couleur2 = "#f49ac1",
  couleur3 = "#8ee8f0",
  couleurManuscrit = "#ffffff",
  taillePolice = 84,
  ombre = true,
  style,
}: SousTitresMulticoloresProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const morceaux = decouper(texte);
  if (morceaux.length === 0) {
    return null;
  }

  // Si l'effet est raccourci, les mots défilent plus vite pour que le dernier soit lu.
  const pas = Math.max(1, Math.min(imagesParMot, Math.floor(durationInFrames / morceaux.length)));
  const morceau = morceaux[Math.min(morceaux.length - 1, Math.floor(frame / pas))];
  const manuscrit = morceau.style === "manuscrit";
  const teinte = {
    normal: couleur,
    couleur2,
    couleur3,
    manuscrit: couleurManuscrit,
  }[morceau.style];

  return (
    <div
      style={{
        width: 1000,
        height: 240,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        ...style,
      }}
    >
      <div
        style={{
          color: teinte,
          fontFamily: manuscrit ? policeManuscrite : policeGrasse,
          fontWeight: manuscrit ? 400 : 800,
          // La manuscrite est plus fine : un peu plus grande, en capitales espacées.
          fontSize: manuscrit ? taillePolice * 1.1 : taillePolice,
          textTransform: manuscrit ? "uppercase" : "none",
          letterSpacing: manuscrit ? taillePolice * 0.12 : taillePolice * -0.02,
          lineHeight: 1.05,
          whiteSpace: "nowrap",
          textShadow: ombre ? "0px 4px 14px rgba(0, 0, 0, 0.35)" : undefined,
        }}
      >
        {morceau.texte}
      </div>
    </div>
  );
};

export const SousTitresMulticolores = Interactive.create({
  Component: SousTitresMulticoloresInner,
  schema: {
    texte: {
      type: "string",
      default: "Elle a *toujours* rêvé de _partir_ [à l'autre] #bout# du monde",
      description:
        "Le texte, lu un mot à la fois. *mot* : 2ᵉ couleur ; #mot# : 3ᵉ couleur ; _mot_ : manuscrit ; [deux mots] : ensemble",
    },
    imagesParMot: {
      type: "number",
      default: 8,
      min: 1,
      integer: true,
      description: "Images par mot",
      hiddenFromList: true,
    },
    couleur: { type: "color", default: "#f8d77a", description: "Couleur des mots normaux" },
    couleur2: { type: "color", default: "#f49ac1", description: "Couleur des *mots*" },
    couleur3: { type: "color", default: "#8ee8f0", description: "Couleur des #mots#" },
    couleurManuscrit: {
      type: "color",
      default: "#ffffff",
      description: "Couleur des _mots_ manuscrits",
    },
    taillePolice: {
      type: "number",
      default: 84,
      min: 30,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
    ombre: { type: "boolean", default: true, description: "Ombre douce sous les mots" },
  },
});
