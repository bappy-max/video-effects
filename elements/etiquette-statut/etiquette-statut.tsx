import type React from "react";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import { Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["600"],
  subsets: ["latin", "latin-ext"],
});

const ICONES = {
  coche: <polyline points="18,52 40,74 82,28" />,
  croix: <path d="M24 24 L76 76 M76 24 L24 76" />,
  horloge: (
    <>
      <circle cx={50} cy={50} r={36} />
      <polyline points="50,28 50,50 66,60" />
    </>
  ),
  envoi: <path d="M14 48 L86 16 L62 86 L46 58 Z M46 58 L86 16" />,
};

type EtiquetteStatutProps = {
  readonly texte?: string;
  readonly icone?: "coche" | "croix" | "horloge" | "envoi";
  readonly couleurFond?: string;
  readonly couleurTexte?: string;
  readonly couleurIcone?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const EtiquetteStatutInner = ({
  texte = "Payé",
  icone = "coche",
  couleurFond = "#ffffff",
  couleurTexte = "#4a4f57",
  couleurIcone = "#2f9e6e",
  taillePolice = 96,
  style,
}: EtiquetteStatutProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // L'étiquette surgit avec un petit rebond, puis l'icône se dessine.
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 200 } });
  const trace = interpolate(frame, [3, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        width: 480,
        height: 180,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: taillePolice * 0.25,
          padding: `${taillePolice * 0.22}px ${taillePolice * 0.4}px`,
          borderRadius: taillePolice * 0.18,
          backgroundColor: couleurFond,
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.25)",
          scale: String(pop),
        }}
      >
        <svg
          width={taillePolice * 0.8}
          height={taillePolice * 0.8}
          viewBox="0 0 100 100"
          fill="none"
          stroke={couleurIcone}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Tracé « au stylo » : un pointillé plus long que l'icône, qui se décale. */}
          <g style={{ strokeDasharray: 400, strokeDashoffset: 400 * (1 - trace) }}>
            {ICONES[icone]}
          </g>
        </svg>
        <div
          style={{
            color: couleurTexte,
            fontFamily: police,
            fontWeight: 600,
            fontSize: taillePolice,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {texte}
        </div>
      </div>
    </div>
  );
};

export const EtiquetteStatut = Interactive.create({
  Component: EtiquetteStatutInner,
  schema: {
    texte: { type: "string", default: "Payé", description: "Texte de l'étiquette" },
    icone: {
      type: "enum",
      variants: { coche: {}, croix: {}, horloge: {}, envoi: {} },
      default: "coche",
      description: "Icône devant le texte",
    },
    couleurFond: { type: "color", default: "#ffffff", description: "Couleur du fond de l'étiquette" },
    couleurTexte: { type: "color", default: "#4a4f57", description: "Couleur du texte" },
    couleurIcone: { type: "color", default: "#2f9e6e", description: "Couleur de l'icône" },
    taillePolice: {
      type: "number",
      default: 96,
      min: 20,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
  },
});
