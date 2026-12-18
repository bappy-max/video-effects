import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const LARGEUR_DE_BASE = 420;
const HAUTEUR_DE_BASE = 260;

type FlecheDessineeProps = {
  readonly couleur?: string;
  readonly epaisseur?: number;
  readonly courbure?: number;
  readonly dureeTrace?: number;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const FlecheDessineeInner = ({
  couleur = "#e3412f",
  epaisseur = 9,
  courbure = 0.35,
  dureeTrace = 14,
  graine = "fleche",
  style,
}: FlecheDessineeProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // La boîte peut être agrandie ou tournée dans le Studio : la flèche va de son coin
  // bas-gauche à son coin haut-droit.
  const largeur =
    typeof style?.width === "number" ? style.width : LARGEUR_DE_BASE;
  const hauteur =
    typeof style?.height === "number" ? style.height : HAUTEUR_DE_BASE;
  const marge = epaisseur * 2;
  const depart = [marge, hauteur - marge];
  const arrivee = [largeur - marge * 2.5, marge * 2.5];
  const dx = arrivee[0] - depart[0];
  const dy = arrivee[1] - depart[1];
  const longueurDroite = Math.hypot(dx, dy);

  // Courbe en arc, avec un léger tremblement de main.
  const points: [number, number][] = [];
  const nombre = 48;
  for (let i = 0; i <= nombre; i++) {
    const t = i / nombre;
    const bombe = Math.sin(Math.PI * t) * courbure * longueurDroite * 0.5;
    const tremble =
      (random(`${graine}-${i}`) * 2 - 1) * epaisseur * 0.12 * Math.sin(Math.PI * t);
    const decalage = bombe + tremble;
    points.push([
      depart[0] + dx * t + (dy / longueurDroite) * decalage,
      depart[1] + dy * t - (dx / longueurDroite) * decalage,
    ]);
  }

  let longueur = 0;
  for (let i = 1; i < points.length; i++) {
    longueur += Math.hypot(
      points[i][0] - points[i - 1][0],
      points[i][1] - points[i - 1][1],
    );
  }

  // La pointe suit la direction de la fin du trait.
  const [ax, ay] = points[points.length - 4];
  const [bx, by] = points[points.length - 1];
  const angle = Math.atan2(by - ay, bx - ax);
  const taillePointe = Math.min(70, longueur * 0.18);
  const branche = (ecart: number) => [
    bx - taillePointe * Math.cos(angle + ecart),
    by - taillePointe * Math.sin(angle + ecart),
  ];
  const [g, d] = [branche(0.5), branche(-0.5)];

  // Le trait se dessine, puis la pointe en quelques images, sans dépasser la fin de l'effet.
  const fin = Math.max(2, Math.min(dureeTrace, durationInFrames - 1));
  const finTrait = Math.max(1, Math.round(fin * 0.75));
  const avanceeTrait = interpolate(frame, [0, finTrait], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const avanceePointe = interpolate(frame, [finTrait, fin], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const trait = {
    fill: "none",
    stroke: couleur,
    strokeWidth: epaisseur,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <div style={{ width: LARGEUR_DE_BASE, height: HAUTEUR_DE_BASE, ...style }}>
      <svg width={largeur} height={hauteur} style={{ overflow: "visible" }}>
        <polyline
          {...trait}
          points={points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}
          strokeDasharray={longueur}
          strokeDashoffset={longueur * (1 - avanceeTrait)}
        />
        <polyline
          {...trait}
          points={`${g[0].toFixed(1)},${g[1].toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${d[0].toFixed(1)},${d[1].toFixed(1)}`}
          strokeDasharray={taillePointe * 2}
          strokeDashoffset={taillePointe * 2 * (1 - avanceePointe)}
        />
      </svg>
    </div>
  );
};

export const FlecheDessinee = Interactive.create({
  Component: FlecheDessineeInner,
  schema: {
    couleur: {
      type: "color",
      default: "#e3412f",
      description: "Couleur du trait",
    },
    epaisseur: {
      type: "number",
      default: 9,
      min: 1,
      description: "Épaisseur du trait en pixels",
      hiddenFromList: true,
    },
    courbure: {
      type: "number",
      default: 0.35,
      min: -1,
      max: 1,
      description: "Courbure de la flèche (0 : droite ; négatif : courbe de l'autre côté)",
      hiddenFromList: false,
    },
    dureeTrace: {
      type: "number",
      default: 14,
      min: 2,
      integer: true,
      description: "Images pour dessiner la flèche",
      hiddenFromList: true,
    },
    graine: {
      type: "string",
      default: "fleche",
      description: "Changer ce mot change le tremblement du trait",
    },
  },
});
