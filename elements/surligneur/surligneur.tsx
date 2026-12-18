import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const LARGEUR_DE_BASE = 600;
const HAUTEUR_DE_BASE = 90;

type SurligneurProps = {
  readonly couleur?: string;
  readonly opacite?: number;
  readonly dureeTrace?: number;
  readonly inclinaison?: number;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const SurligneurInner = ({
  couleur = "#ffe45c",
  opacite = 0.85,
  dureeTrace = 10,
  inclinaison = -1.5,
  graine = "surligneur",
  style,
}: SurligneurProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // La boîte se redimensionne dans le Studio pour couvrir exactement la phrase.
  const largeur =
    typeof style?.width === "number" ? style.width : LARGEUR_DE_BASE;
  const hauteur =
    typeof style?.height === "number" ? style.height : HAUTEUR_DE_BASE;

  // Bords d'un vrai coup de feutre : un peu irréguliers, extrémités biseautées.
  const bord = (cote: string, y: number) =>
    Array.from({ length: 13 }, (_, i) => {
      const x = (i / 12) * largeur;
      const ecart = (random(`${graine}-${cote}-${i}`) * 2 - 1) * hauteur * 0.05;
      return [x, y + ecart] as const;
    });
  const haut = bord("haut", hauteur * 0.08);
  const bas = bord("bas", hauteur * 0.92).reverse();
  const biseau = hauteur * 0.18;
  const contour = [
    [biseau, haut[0][1]],
    ...haut.slice(1),
    [largeur - biseau * 0.4, bas[0][1]],
    ...bas.slice(1),
    [0, bas[bas.length - 1][1]],
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

  // Le surligneur passe de gauche à droite, vite au début, plus lentement à la fin.
  const fin = Math.max(1, Math.min(dureeTrace, durationInFrames - 1));
  const avancee = interpolate(frame, [0, fin], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: LARGEUR_DE_BASE,
        height: HAUTEUR_DE_BASE,
        rotate: `${inclinaison}deg`,
        // Mélange « produit » : le texte reste lisible à travers la couleur.
        mixBlendMode: "multiply",
        ...style,
      }}
    >
      <svg
        width={largeur}
        height={hauteur}
        style={{ overflow: "visible", clipPath: `inset(-20% ${(1 - avancee) * 100}% -20% 0)` }}
      >
        <polygon points={contour} fill={couleur} opacity={opacite} />
      </svg>
    </div>
  );
};

export const Surligneur = Interactive.create({
  Component: SurligneurInner,
  schema: {
    couleur: {
      type: "color",
      default: "#ffe45c",
      description: "Couleur du surligneur",
    },
    opacite: {
      type: "number",
      default: 0.85,
      min: 0,
      max: 1,
      description: "Opacité de la couleur",
      hiddenFromList: true,
    },
    dureeTrace: {
      type: "number",
      default: 10,
      min: 1,
      integer: true,
      description: "Images pour surligner toute la longueur",
      hiddenFromList: true,
    },
    inclinaison: {
      type: "number",
      default: -1.5,
      description: "Inclinaison en degrés, comme un geste à la main",
      hiddenFromList: true,
    },
    graine: {
      type: "string",
      default: "surligneur",
      description: "Changer ce mot change les irrégularités des bords",
    },
  },
});
