import type React from "react";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["600"],
  subsets: ["latin", "latin-ext"],
});

type ListeCocheeProps = {
  readonly elements?: string;
  readonly imagesParElement?: number;
  readonly couleurTexte?: string;
  readonly couleurCase?: string;
  readonly couleurCoche?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const ENTREE = 8;
const SORTIE = 8;

const ListeCocheeInner = ({
  elements = "État des lieux | Dépôt de garantie | Assurance habitation",
  imagesParElement = 20,
  couleurTexte = "#1f1f1f",
  couleurCase = "#1f1f1f",
  couleurCoche = "#2f9e6e",
  taillePolice = 64,
  style,
}: ListeCocheeProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const lignes = elements
    .split("|")
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne.length > 0);

  // Si l'effet est raccourci, les lignes arrivent plus vite pour être toutes cochées avant la sortie.
  const disponible = Math.max(1, durationInFrames - SORTIE - ENTREE * 2);
  const pas = Math.max(
    1,
    Math.min(imagesParElement, Math.floor(disponible / Math.max(1, lignes.length))),
  );
  const sortie = interpolate(
    frame,
    [Math.max(0, durationInFrames - SORTIE), Math.max(1, durationInFrames - 1)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const tailleCase = taillePolice * 1.05;

  return (
    <div
      style={{
        width: 900,
        height: 520,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: taillePolice * 0.55,
        opacity: sortie,
        ...style,
      }}
    >
      {lignes.map((ligne, index) => {
        const debut = index * pas;
        const apparition = interpolate(frame, [debut, debut + ENTREE], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        // La case se coche juste après l'arrivée de la ligne.
        const coche = interpolate(
          frame,
          [debut + ENTREE, debut + ENTREE * 2],
          [0, 1],
          {
            easing: Easing.inOut(Easing.quad),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        const longueurCoche = 100;

        return (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: taillePolice * 0.4,
              opacity: apparition,
              translate: `${interpolate(apparition, [0, 1], [-30, 0])}px 0px`,
            }}
          >
            <svg
              width={tailleCase}
              height={tailleCase}
              viewBox="0 0 100 100"
              style={{ flexShrink: 0 }}
            >
              <rect
                x={5}
                y={5}
                width={90}
                height={90}
                rx={22}
                fill={coche > 0 ? couleurCoche : "none"}
                stroke={coche > 0 ? couleurCoche : couleurCase}
                strokeWidth={8}
              />
              <polyline
                points="27,52 44,69 75,33"
                fill="none"
                stroke="#ffffff"
                strokeWidth={11}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={longueurCoche}
                strokeDashoffset={longueurCoche * (1 - coche)}
              />
            </svg>
            <div
              style={{
                color: couleurTexte,
                fontFamily: police,
                fontWeight: 600,
                fontSize: taillePolice,
                lineHeight: 1.1,
                letterSpacing: taillePolice * -0.01,
              }}
            >
              {ligne}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ListeCochee = Interactive.create({
  Component: ListeCocheeInner,
  schema: {
    elements: {
      type: "string",
      default: "État des lieux | Dépôt de garantie | Assurance habitation",
      description: "Les lignes de la liste, séparées par « | »",
    },
    imagesParElement: {
      type: "number",
      default: 20,
      min: 1,
      integer: true,
      description: "Images entre deux lignes",
      hiddenFromList: true,
    },
    couleurTexte: {
      type: "color",
      default: "#1f1f1f",
      description: "Couleur du texte",
    },
    couleurCase: {
      type: "color",
      default: "#1f1f1f",
      description: "Couleur des cases vides",
    },
    couleurCoche: {
      type: "color",
      default: "#2f9e6e",
      description: "Couleur des cases cochées",
    },
    taillePolice: {
      type: "number",
      default: 64,
      min: 30,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
  },
});
