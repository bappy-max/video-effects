import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type CurseurClicProps = {
  readonly forme?: "main" | "fleche";
  readonly couleur?: string;
  readonly couleurContour?: string;
  readonly distance?: number;
  readonly angle?: number;
  readonly dureeArrivee?: number;
  readonly imageClic?: number;
  readonly style?: React.CSSProperties;
};

// Main dessinée à la main (index levé), pointe de l'index en (30, 6) dans une boîte de 100 × 120.
const MAIN =
  "M30 6 C24 6 22 11 22 16 L22 62 L15 55 C10 50 3 52 3 59 C3 63 5 66 8 70 L25 96 C30 104 38 112 52 112 L70 112 C84 112 92 100 92 86 L92 58 C92 52 88 48 83 48 C80 48 78 49 76 51 C75 45 71 42 66 42 C62 42 59 44 58 47 C56 42 52 39 47 39 C43 39 40 41 38 43 L38 16 C38 11 36 6 30 6 Z";
const DOIGTS = "M58 47 L58 66 M76 51 L76 68 M38 43 L38 64";
// Flèche de souris classique, pointe en (8, 6).
const FLECHE = "M8 6 L8 92 L30 72 L46 108 L60 102 L44 68 L74 68 Z";

const CurseurClicInner = ({
  forme = "main",
  couleur = "#ffffff",
  couleurContour = "#111111",
  distance = 260,
  angle = 35,
  dureeArrivee = 12,
  imageClic = 16,
  style,
}: CurseurClicProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Si l'effet est raccourci, le clic arrive au plus tard 4 images avant la fin.
  const clic = Math.max(1, Math.min(imageClic, durationInFrames - 4));
  const arrivee = Math.max(1, Math.min(dureeArrivee, clic));
  const avancee = interpolate(frame, [0, arrivee], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radians = (angle * Math.PI) / 180;
  const dx = Math.cos(radians) * distance * (1 - avancee);
  const dy = Math.sin(radians) * distance * (1 - avancee);

  // Au clic : le curseur s'enfonce 3 images, et un cercle s'élargit puis s'efface.
  const appui = interpolate(frame, [clic, clic + 1.5, clic + 3], [1, 0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const onde = interpolate(frame, [clic, clic + 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pointe = forme === "main" ? [30, 6] : [8, 6];

  return (
    <div style={{ width: 160, height: 180, position: "relative", ...style }}>
      {frame >= clic ? (
        <div
          style={{
            position: "absolute",
            left: pointe[0] * 1.3 - 50,
            top: pointe[1] * 1.3 - 50,
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: `6px solid ${couleur}`,
            boxSizing: "border-box",
            scale: String(0.2 + onde * 1.2),
            opacity: 1 - onde,
          }}
        />
      ) : null}
      <svg
        width={130}
        height={156}
        viewBox="0 0 100 120"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          overflow: "visible",
          translate: `${dx}px ${dy}px`,
          scale: String(appui),
          transformOrigin: `${pointe[0] * 1.3}px ${pointe[1] * 1.3}px`,
          filter: "drop-shadow(0px 6px 10px rgba(0, 0, 0, 0.3))",
        }}
      >
        <path
          d={forme === "main" ? MAIN : FLECHE}
          fill={couleur}
          stroke={couleurContour}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {forme === "main" ? (
          <path d={DOIGTS} fill="none" stroke={couleurContour} strokeWidth={4} strokeLinecap="round" />
        ) : null}
      </svg>
    </div>
  );
};

export const CurseurClic = Interactive.create({
  Component: CurseurClicInner,
  schema: {
    forme: {
      type: "enum",
      variants: { main: {}, fleche: {} },
      default: "main",
      description: "Main avec l'index levé, ou flèche de souris",
    },
    couleur: {
      type: "color",
      default: "#ffffff",
      description: "Couleur du curseur et du cercle du clic",
    },
    couleurContour: {
      type: "color",
      default: "#111111",
      description: "Couleur du contour du curseur",
    },
    distance: {
      type: "number",
      default: 260,
      min: 0,
      description: "Distance en pixels d'où arrive le curseur",
      hiddenFromList: true,
    },
    angle: {
      type: "number",
      default: 35,
      description: "Direction d'arrivée en degrés (0 : depuis la droite ; 90 : depuis le bas)",
      hiddenFromList: true,
    },
    dureeArrivee: {
      type: "number",
      default: 12,
      min: 1,
      integer: true,
      description: "Images pour que le curseur arrive",
      hiddenFromList: true,
    },
    imageClic: {
      type: "number",
      default: 16,
      min: 1,
      integer: true,
      description: "Image du clic",
      hiddenFromList: true,
    },
  },
});
