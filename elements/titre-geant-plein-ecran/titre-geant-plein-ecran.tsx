import type React from "react";
import { loadFont as chargerUnbounded } from "@remotion/google-fonts/Unbounded";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerUnbounded("normal", {
  weights: ["900"],
  subsets: ["latin", "latin-ext"],
});

type TitreGeantPleinEcranProps = {
  readonly texte?: string;
  readonly couleur?: string;
  readonly hauteurLigne?: number;
  readonly imagesParLigne?: number;
  readonly ombre?: boolean;
  readonly style?: React.CSSProperties;
};

const LARGEUR = 1000;

const TitreGeantPleinEcranInner = ({
  texte = "365 | JOURS | DE | VIDÉOS",
  couleur = "#f8d77a",
  hauteurLigne = 230,
  imagesParLigne = 4,
  ombre = true,
  style,
}: TitreGeantPleinEcranProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const lignes = texte
    .split("|")
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne.length > 0);
  // Les lignes tombent une à une ; si l'effet est raccourci, plus vite.
  const pas = Math.max(0, Math.min(imagesParLigne, Math.floor((durationInFrames - 1) / Math.max(1, lignes.length))));
  const taille = hauteurLigne * 0.92;

  return (
    <div style={{ width: LARGEUR, height: hauteurLigne * lignes.length, ...style }}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${LARGEUR} ${hauteurLigne * lignes.length}`}
        preserveAspectRatio="none"
        style={{ overflow: "visible", filter: ombre ? "drop-shadow(0px 6px 16px rgba(0, 0, 0, 0.3))" : undefined }}
      >
        {lignes.map((ligne, index) =>
          frame >= index * pas ? (
            <text
              key={index}
              x={0}
              y={hauteurLigne * (index + 0.84)}
              // Chaque ligne est étirée pour remplir exactement toute la largeur.
              textLength={LARGEUR}
              lengthAdjust="spacingAndGlyphs"
              fill={couleur}
              fontFamily={police}
              fontWeight={900}
              fontSize={taille}
            >
              {ligne}
            </text>
          ) : null,
        )}
      </svg>
    </div>
  );
};

export const TitreGeantPleinEcran = Interactive.create({
  Component: TitreGeantPleinEcranInner,
  schema: {
    texte: {
      type: "string",
      default: "365 | JOURS | DE | VIDÉOS",
      description: "Les lignes du titre, séparées par « | »",
    },
    couleur: { type: "color", default: "#f8d77a", description: "Couleur du titre" },
    hauteurLigne: {
      type: "number",
      default: 230,
      min: 40,
      description: "Hauteur de chaque ligne en pixels",
      hiddenFromList: true,
    },
    imagesParLigne: {
      type: "number",
      default: 4,
      min: 0,
      integer: true,
      description: "Images entre deux lignes (0 : tout d'un coup)",
      hiddenFromList: true,
    },
    ombre: { type: "boolean", default: true, description: "Ombre douce sous le titre" },
  },
});
