import type React from "react";
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type TitreMachineAEcrireProps = {
  readonly texte?: string;
  readonly imagesParLettre?: number;
  readonly curseur?: boolean;
  readonly couleur?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const TitreMachineAEcrireInner = ({
  texte = "Tout commence ici.",
  imagesParLettre = 3,
  curseur = true,
  couleur = "#1f1f1f",
  taillePolice = 100,
  style,
}: TitreMachineAEcrireProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Découpe en lettres (Array.from garde les accents et les emojis entiers).
  const lettres = Array.from(texte);

  // L'écriture se termine toujours avant la sortie, même si l'effet est raccourci.
  const finEcriture = Math.max(
    1,
    Math.min(
      lettres.length * Math.max(1, imagesParLettre),
      durationInFrames - 11,
    ),
  );
  const nombreVisibles = Math.floor(
    interpolate(frame, [0, finEcriture], [0, lettres.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Le curseur reste allumé pendant la frappe, puis clignote (8 images allumé, 8 éteint).
  const curseurAllume =
    frame < finEcriture || Math.floor((frame - finEcriture) / 8) % 2 === 0;

  // Disparition sur les 10 dernières images, comptées depuis la fin.
  const sortie = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        width: 960,
        height: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        style={{
          color: couleur,
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: taillePolice,
          fontWeight: 700,
          lineHeight: 1.15,
          textAlign: "center",
          opacity: sortie,
        }}
      >
        {lettres.slice(0, nombreVisibles).join("")}
        {curseur ? (
          // Repère sans largeur : le curseur ne décale jamais le texte.
          <span style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: "0.04em",
                top: "0.08em",
                width: "0.1em",
                height: "0.95em",
                backgroundColor: couleur,
                opacity: curseurAllume ? 1 : 0,
              }}
            />
          </span>
        ) : null}
        {/* Le reste du texte est déjà placé mais invisible : les lignes ne sautent pas. */}
        <span style={{ opacity: 0 }}>
          {lettres.slice(nombreVisibles).join("")}
        </span>
      </div>
    </div>
  );
};

export const TitreMachineAEcrire = Interactive.create({
  Component: TitreMachineAEcrireInner,
  schema: {
    texte: {
      type: "string",
      default: "Tout commence ici.",
      description: "Texte du titre",
    },
    imagesParLettre: {
      type: "number",
      default: 3,
      min: 1,
      integer: true,
      description: "Images par lettre (vitesse de frappe)",
      hiddenFromList: true,
    },
    curseur: {
      type: "boolean",
      default: true,
      description: "Afficher le curseur",
    },
    couleur: { type: "color", default: "#1f1f1f", description: "Couleur" },
    taillePolice: {
      type: "number",
      default: 100,
      min: 20,
      description: "Taille du texte",
      hiddenFromList: true,
    },
  },
});
