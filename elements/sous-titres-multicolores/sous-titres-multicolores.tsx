import type React from "react";
import { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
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

// Marques possibles dans le texte d'un mot : *mot* → 2ᵉ couleur, #mot# → 3ᵉ couleur, _mot_ → manuscrit.
// La ponctuation de fin de mot (, . ; :) est retirée : les sous-titres mot à mot s'en passent.
const lireMot = (brut: string): { texte: string; style: Style } => {
  const mot = brut.trim().replace(/[,.;:]+$/, "");
  const marque = mot.match(/^([*#_])(.+)\1$/);
  if (!marque) {
    return { texte: mot, style: "normal" };
  }
  const style: Style = marque[1] === "*" ? "couleur2" : marque[1] === "#" ? "couleur3" : "manuscrit";
  return { texte: marque[2], style };
};

// Transcription d'exemple (aperçu) : un mot toutes les 270 ms. Une espace précède chaque mot sauf le premier.
const EXEMPLE: Caption[] = "Elle a *toujours* rêvé de _partir_ à l'autre #bout# du monde"
  .split(" ")
  .map((mot, index) => ({
    text: index === 0 ? mot : ` ${mot}`,
    startMs: 100 + index * 270,
    endMs: 100 + index * 270 + 250,
    timestampMs: null,
    confidence: null,
  }));

type SousTitresMulticoloresProps = {
  readonly captions?: Caption[];
  readonly regroupement?: number;
  readonly couleur?: string;
  readonly couleur2?: string;
  readonly couleur3?: string;
  readonly couleurManuscrit?: string;
  readonly taillePolice?: number;
  readonly ombre?: boolean;
  readonly style?: React.CSSProperties;
};

const SousTitresMulticoloresInner = ({
  captions = EXEMPLE,
  regroupement = 0,
  couleur = "#f8d77a",
  couleur2 = "#f49ac1",
  couleur3 = "#8ee8f0",
  couleurManuscrit = "#ffffff",
  taillePolice = 84,
  ombre = true,
  style,
}: SousTitresMulticoloresProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  // Pages de mots : 0 = un mot à la fois ; plus la valeur est grande, plus les mots proches s'affichent ensemble.
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: Math.max(0, regroupement) }),
    [captions, regroupement],
  );
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  // Pendant un blanc de la voix, le dernier mot ne reste pas plus de 0,6 s.
  const dernier = page?.tokens[page.tokens.length - 1];
  if (!page || !dernier || ms > dernier.toMs + 600) {
    return <div style={{ width: 1000, height: 240, ...style }} />;
  }

  const teintes = { normal: couleur, couleur2, couleur3, manuscrit: couleurManuscrit };

  return (
    <div
      style={{
        width: 1000,
        height: 240,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        alignContent: "center",
        justifyContent: "center",
        columnGap: taillePolice * 0.3,
        textAlign: "center",
        ...style,
      }}
    >
      {page.tokens.map((jeton, index) => {
        const mot = lireMot(jeton.text);
        const manuscrit = mot.style === "manuscrit";
        return (
          <span
            key={index}
            style={{
              color: teintes[mot.style],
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
            {mot.texte}
          </span>
        );
      })}
    </div>
  );
};

export const SousTitresMulticolores = Interactive.create({
  Component: SousTitresMulticoloresInner,
  schema: {
    ...Interactive.captionsSchema,
    regroupement: {
      type: "number",
      default: 0,
      min: 0,
      max: 3000,
      step: 50,
      description: "Regroupement des mots en ms (0 : un mot à la fois)",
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
