import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const LARGEUR_DE_BASE = 520;
const HAUTEUR_DE_BASE = 220;

type EntourageAuFeutreProps = {
  readonly couleur?: string;
  readonly epaisseur?: number;
  readonly tours?: number;
  readonly dureeTrace?: number;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const EntourageAuFeutreInner = ({
  couleur = "#e3412f",
  epaisseur = 8,
  tours = 2,
  dureeTrace = 12,
  graine = "feutre",
  style,
}: EntourageAuFeutreProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // La boîte peut être redimensionnée dans le Studio pour entourer un mot plus long ou plus court.
  const largeur =
    typeof style?.width === "number" ? style.width : LARGEUR_DE_BASE;
  const hauteur =
    typeof style?.height === "number" ? style.height : HAUTEUR_DE_BASE;
  const marge = epaisseur * 1.5;
  const rayonX = largeur / 2 - marge;
  const rayonY = hauteur / 2 - marge;

  // Des boucles d'ellipse qui ne se superposent jamais tout à fait, comme à main levée.
  const nombreDeTours = Math.max(1, tours);
  const angleTotal = Math.PI * 2 * nombreDeTours + 0.5;
  const pas = Math.PI / 60;
  const points: [number, number][] = [];
  for (let angle = 0; angle <= angleTotal; angle += pas) {
    const boucle = angle / (Math.PI * 2);
    const variation = (n: string) =>
      random(`${graine}-${n}-${Math.floor(boucle)}`) * 2 - 1;
    const melange = boucle - Math.floor(boucle);
    // Chaque tour a sa taille et son décalage ; on passe de l'un à l'autre en douceur.
    const suivant = (n: string) =>
      random(`${graine}-${n}-${Math.floor(boucle) + 1}`) * 2 - 1;
    const ecart = (n: string) =>
      variation(n) * (1 - melange) + suivant(n) * melange;
    const rx = rayonX * (0.9 + 0.08 * ecart("rx"));
    const ry = rayonY * (0.82 + 0.15 * ecart("ry"));
    // Départ en haut à gauche, sens des aiguilles d'une montre, légère inclinaison.
    const a = angle + Math.PI * 1.15;
    const x = largeur / 2 + rx * Math.cos(a) + rayonX * 0.06 * ecart("dx");
    const y =
      hauteur / 2 +
      ry * Math.sin(a) +
      rayonY * 0.12 * ecart("dy") +
      (x - largeur / 2) * -0.06;
    points.push([x, y]);
  }

  let longueur = 0;
  for (let i = 1; i < points.length; i++) {
    longueur += Math.hypot(
      points[i][0] - points[i - 1][0],
      points[i][1] - points[i - 1][1],
    );
  }

  // Le trait se dessine en `dureeTrace` images, sans jamais dépasser la durée de l'effet.
  const fin = Math.max(1, Math.min(dureeTrace, durationInFrames - 1));
  const avancee = interpolate(frame, [0, fin], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: LARGEUR_DE_BASE,
        height: HAUTEUR_DE_BASE,
        ...style,
      }}
    >
      <svg width={largeur} height={hauteur} style={{ overflow: "visible" }}>
        <polyline
          points={points
            .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
            .join(" ")}
          fill="none"
          stroke={couleur}
          strokeWidth={epaisseur}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={longueur}
          strokeDashoffset={longueur * (1 - avancee)}
        />
      </svg>
    </div>
  );
};

export const EntourageAuFeutre = Interactive.create({
  Component: EntourageAuFeutreInner,
  schema: {
    couleur: {
      type: "color",
      default: "#e3412f",
      description: "Couleur du feutre",
    },
    epaisseur: {
      type: "number",
      default: 8,
      min: 1,
      description: "Épaisseur du trait en pixels",
      hiddenFromList: true,
    },
    tours: {
      type: "number",
      default: 2,
      min: 1,
      max: 5,
      integer: true,
      description: "Nombre de tours du cercle",
      hiddenFromList: true,
    },
    dureeTrace: {
      type: "number",
      default: 12,
      min: 1,
      integer: true,
      description: "Images pour tracer le cercle",
      hiddenFromList: true,
    },
    graine: {
      type: "string",
      default: "feutre",
      description: "Changer ce mot change la forme du tracé",
    },
  },
});
