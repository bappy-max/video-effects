import type React from "react";
import { useId } from "react";
import { loadFont as chargerFraunces } from "@remotion/google-fonts/Fraunces";
import { Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerFraunces("normal", {
  weights: ["700"],
  subsets: ["latin", "latin-ext"],
});

type TexteEnArcProps = {
  readonly texte?: string;
  readonly couleur?: string;
  readonly taillePolice?: number;
  readonly courbure?: number;
  readonly sens?: "vers-la-droite" | "vers-la-gauche";
  readonly vitesse?: number;
  readonly style?: React.CSSProperties;
};

const LARGEUR = 1000;
const HAUTEUR = 360;

const TexteEnArcInner = ({
  texte = "En partant de rien",
  couleur = "#fdf0b0",
  taillePolice = 84,
  courbure = 0.3,
  sens = "vers-la-droite",
  vitesse = 3,
  style,
}: TexteEnArcProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const id = `arc-${useId().replace(/:/g, "")}`;

  // Un arc dans la largeur de la boîte ; on mesure sa longueur pour placer le texte au milieu.
  const bas = HAUTEUR * 0.72;
  const fleche = courbure * HAUTEUR;
  const sommet = bas - fleche * 2;
  const chemin = `M 0 ${bas} Q ${LARGEUR / 2} ${sommet} ${LARGEUR} ${bas}`;
  let longueurArc = 0;
  for (let i = 1; i <= 40; i++) {
    const t0 = (i - 1) / 40;
    const t1 = i / 40;
    const y0 = (1 - t0) ** 2 * bas + 2 * (1 - t0) * t0 * sommet + t0 ** 2 * bas;
    const y1 = (1 - t1) ** 2 * bas + 2 * (1 - t1) * t1 * sommet + t1 ** 2 * bas;
    longueurArc += Math.hypot(LARGEUR / 40, y1 - y0);
  }

  // Le texte glisse le long de l'arc d'une vitesse constante et passe au milieu à mi-effet.
  const milieu = durationInFrames / 2;
  const direction = sens === "vers-la-droite" ? 1 : -1;
  const decalage = interpolate(frame, [0, durationInFrames], [-milieu, durationInFrames - milieu]) * vitesse * direction;

  return (
    <div
      style={{
        width: LARGEUR,
        height: HAUTEUR,
        overflow: "hidden",
        // Les bords s'effacent en fondu : le texte n'est jamais coupé net.
        maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        ...style,
      }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}>
        <defs>
          <path id={id} d={chemin} />
        </defs>
        <text
          fill={couleur}
          fontFamily={police}
          fontWeight={700}
          fontSize={taillePolice}
          textAnchor="middle"
          style={{ filter: "drop-shadow(0px 4px 10px rgba(0, 0, 0, 0.3))" }}
        >
          <textPath href={`#${id}`} startOffset={longueurArc / 2 + decalage}>
            {texte}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export const TexteEnArc = Interactive.create({
  Component: TexteEnArcInner,
  schema: {
    texte: { type: "string", default: "En partant de rien", description: "Le texte qui glisse sur l'arc" },
    couleur: { type: "color", default: "#fdf0b0", description: "Couleur du texte" },
    taillePolice: {
      type: "number",
      default: 84,
      min: 30,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
    courbure: {
      type: "number",
      default: 0.3,
      min: -0.45,
      max: 0.45,
      description: "Courbure de l'arc (0 : droit ; négatif : en creux)",
      hiddenFromList: true,
    },
    sens: {
      type: "enum",
      variants: { "vers-la-droite": {}, "vers-la-gauche": {} },
      default: "vers-la-droite",
      description: "Sens du défilement",
    },
    vitesse: {
      type: "number",
      default: 3,
      min: 0,
      description: "Pixels parcourus par image",
      hiddenFromList: true,
    },
  },
});
