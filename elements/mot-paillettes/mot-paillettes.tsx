import type React from "react";
import { loadFont as chargerUnbounded } from "@remotion/google-fonts/Unbounded";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: police } = chargerUnbounded("normal", {
  weights: ["800"],
  subsets: ["latin", "latin-ext"],
});

// Étincelle à quatre branches, centrée sur (0, 0), de rayon 1.
const ETINCELLE = "M0 -1 Q0.12 -0.12 1 0 Q0.12 0.12 0 1 Q-0.12 0.12 -1 0 Q-0.12 -0.12 0 -1 Z";

type MotPaillettesProps = {
  readonly texte?: string;
  readonly couleur?: string;
  readonly couleurEclat?: string;
  readonly taillePolice?: number;
  readonly nombre?: number;
  readonly dureeEclat?: number;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const LARGEUR = 900;
const HAUTEUR = 260;

const MotPaillettesInner = ({
  texte = "rêve",
  couleur = "#f8d77a",
  couleurEclat = "#ffffff",
  taillePolice = 120,
  nombre = 40,
  dureeEclat = 22,
  graine = "paillettes",
  style,
}: MotPaillettesProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const eclat = Math.max(2, Math.min(dureeEclat, durationInFrames - 1));

  // Le mot sort du flou pendant que les paillettes s'éteignent.
  const apparition = interpolate(frame, [2, Math.max(3, Math.min(8, eclat * 0.5))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Un flash blanc sur les toutes premières images.
  const flash = interpolate(frame, [0, 1, 4], [0.9, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Zone couverte par le mot, à peu près : les paillettes y naissent.
  const demiLargeur = Math.min(LARGEUR / 2, texte.length * taillePolice * 0.42);
  const demiHauteur = taillePolice * 0.45;

  return (
    <div style={{ width: LARGEUR, height: HAUTEUR, position: "relative", ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: couleur,
          fontFamily: police,
          fontWeight: 800,
          fontSize: taillePolice,
          letterSpacing: taillePolice * -0.02,
          whiteSpace: "nowrap",
          opacity: apparition,
          filter: `blur(${(1 - apparition) * 10}px)`,
        }}
      >
        {texte}
      </div>
      <svg
        width="100%"
        height="100%"
        viewBox={`${-LARGEUR / 2} ${-HAUTEUR / 2} ${LARGEUR} ${HAUTEUR}`}
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <ellipse
          rx={demiLargeur * 1.1}
          ry={demiHauteur * 1.4}
          fill={couleurEclat}
          opacity={flash * 0.85}
          style={{ filter: "blur(18px)" }}
        />
        {Array.from({ length: nombre }, (_, i) => {
          // Chaque paillette naît sur le mot, s'écarte un peu, rétrécit et s'éteint à son rythme.
          const vie = eclat * (0.5 + random(`${graine}-vie-${i}`) * 0.5);
          const t = interpolate(frame, [0, vie], [0, 1], {
            easing: Easing.out(Easing.quad),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          if (t >= 1) {
            return null;
          }
          const x = (random(`${graine}-x-${i}`) * 2 - 1) * demiLargeur;
          const y = (random(`${graine}-y-${i}`) * 2 - 1) * demiHauteur;
          const rayon = (8 + random(`${graine}-r-${i}`) * 18) * (1 - t * 0.7);
          const scintille = Math.floor(frame / 2 + i) % 3 === 0 ? 0.5 : 1;
          return (
            <path
              key={i}
              d={ETINCELLE}
              fill={couleurEclat}
              opacity={Math.min(1, (1 - t) * 2) * scintille}
              transform={`translate(${x * (1 + t * 0.25)} ${y * (1 + t * 0.4) - t * 10}) scale(${rayon})`}
            />
          );
        })}
      </svg>
    </div>
  );
};

export const MotPaillettes = Interactive.create({
  Component: MotPaillettesInner,
  schema: {
    texte: { type: "string", default: "rêve", description: "Le mot qui apparaît" },
    couleur: { type: "color", default: "#f8d77a", description: "Couleur du mot" },
    couleurEclat: { type: "color", default: "#ffffff", description: "Couleur des paillettes et du flash" },
    taillePolice: {
      type: "number",
      default: 120,
      min: 30,
      description: "Taille du mot en pixels",
      hiddenFromList: true,
    },
    nombre: {
      type: "number",
      default: 40,
      min: 0,
      integer: true,
      description: "Nombre de paillettes",
      hiddenFromList: true,
    },
    dureeEclat: {
      type: "number",
      default: 22,
      min: 2,
      integer: true,
      description: "Images pour que les paillettes s'éteignent",
      hiddenFromList: true,
    },
    graine: { type: "string", default: "paillettes", description: "Changer ce mot change la place des paillettes" },
  },
});
