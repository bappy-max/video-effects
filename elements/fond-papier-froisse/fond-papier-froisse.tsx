import { useId } from "react";
import { Interactive, random, useCurrentFrame } from "remotion";

type FondPapierFroisseProps = {
  readonly couleur?: string;
  readonly relief?: number;
  readonly plis?: number;
  readonly lumiere?: number;
  readonly bouger?: boolean;
  readonly graine?: string;
};

// Le papier est dessiné dans un cadre vertical 1080×1920, étiré pour couvrir n'importe quel format.
const LARGEUR = 1080;
const HAUTEUR = 1920;

type Point = { x: number; y: number; z: number };

const FondPapierFroisseInner = ({
  couleur = "#a9c6f0",
  relief = 5,
  plis = 7,
  lumiere = 225,
  bouger = false,
  graine = "papier",
}: FondPapierFroisseProps) => {
  const frame = useCurrentFrame();
  const id = `grain-${useId().replace(/:/g, "")}`;
  // En option, le papier change de plis toutes les 4 images, façon animation image par image.
  const tirage = bouger ? `${graine}-${Math.floor(frame / 4) % 3}` : graine;

  // Une grille de points un peu décalés, chacun à une hauteur au hasard : les facettes du papier.
  const colonnes = Math.max(2, Math.round(plis));
  const cote = LARGEUR / colonnes;
  const lignes = Math.ceil(HAUTEUR / cote);
  const points: Point[][] = [];
  for (let l = 0; l <= lignes; l++) {
    const ligne: Point[] = [];
    for (let c = 0; c <= colonnes; c++) {
      const bord = c === 0 || c === colonnes;
      ligne.push({
        x: c * cote + (bord ? 0 : (random(`${tirage}-x-${l}-${c}`) - 0.5) * cote * 0.8),
        y: l * cote + (random(`${tirage}-y-${l}-${c}`) - 0.5) * cote * 0.8,
        z: (random(`${tirage}-z-${l}-${c}`) - 0.5) * cote * 0.08 * relief,
      });
    }
    points.push(ligne);
  }

  // La lumière vient en biais ; une facette tournée vers elle s'éclaire, l'autre s'assombrit.
  const azimut = (lumiere * Math.PI) / 180;
  const hauteurSoleil = (40 * Math.PI) / 180;
  const lx = Math.cos(azimut) * Math.cos(hauteurSoleil);
  const ly = Math.sin(azimut) * Math.cos(hauteurSoleil);
  const lz = Math.sin(hauteurSoleil);
  const ombre = (a: Point, b: Point, c: Point) => {
    const ux = b.x - a.x;
    const uy = b.y - a.y;
    const uz = b.z - a.z;
    const vx = c.x - a.x;
    const vy = c.y - a.y;
    const vz = c.z - a.z;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    if (nz < 0) {
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    const n = Math.hypot(nx, ny, nz) || 1;
    // 0 pour une facette à plat, positif si elle regarde la lumière, négatif sinon.
    return (nx * lx + ny * ly + nz * lz) / n - lz;
  };

  const facettes: { d: string; valeur: number }[] = [];
  for (let l = 0; l < lignes; l++) {
    for (let c = 0; c < colonnes; c++) {
      const a = points[l][c];
      const b = points[l][c + 1];
      const d = points[l + 1][c + 1];
      const e = points[l + 1][c];
      // La diagonale de chaque case change au hasard : les plis ne s'alignent pas.
      const triangles =
        random(`${tirage}-diag-${l}-${c}`) < 0.5
          ? [
              [a, b, d],
              [a, d, e],
            ]
          : [
              [a, b, e],
              [b, d, e],
            ];
      for (const [p, q, r] of triangles) {
        facettes.push({
          d: `M ${p.x} ${p.y} L ${q.x} ${q.y} L ${r.x} ${r.y} Z`,
          valeur: ombre(p, q, r),
        });
      }
    }
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block" }}
    >
      <defs>
        {/* Un grain fin par-dessus, pour la matière du papier. */}
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={4} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" />
        </filter>
      </defs>
      <rect width={LARGEUR} height={HAUTEUR} fill={couleur} />
      {facettes.map((facette, index) => {
        // Les faces éclairées pâlissent un peu, les faces à l'ombre foncent un peu moins fort.
        const opacite = facette.valeur > 0 ? Math.min(0.35, facette.valeur * 0.9) : Math.min(0.22, -facette.valeur * 0.45);
        const teinte = facette.valeur > 0 ? "#ffffff" : "#000000";
        return (
          <path
            key={index}
            d={facette.d}
            fill={teinte}
            fillOpacity={opacite}
            stroke={teinte}
            strokeOpacity={opacite}
            strokeWidth={0.6}
          />
        );
      })}
      <rect width={LARGEUR} height={HAUTEUR} filter={`url(#${id})`} />
    </svg>
  );
};

export const FondPapierFroisse = Interactive.create({
  Component: FondPapierFroisseInner,
  layout: "absolute-fill",
  schema: {
    couleur: { type: "color", default: "#a9c6f0", description: "Couleur du papier" },
    relief: {
      type: "number",
      default: 5,
      min: 0,
      max: 10,
      description: "Profondeur des plis (0 : papier lisse)",
      hiddenFromList: true,
    },
    plis: {
      type: "number",
      default: 7,
      min: 2,
      max: 30,
      integer: true,
      description: "Nombre de facettes sur la largeur (petit : grands plis ; grand : petits plis serrés)",
      hiddenFromList: true,
    },
    lumiere: {
      type: "number",
      default: 225,
      min: 0,
      max: 360,
      description: "Direction de la lumière en degrés",
      hiddenFromList: true,
    },
    bouger: { type: "boolean", default: false, description: "Changer les plis toutes les 4 images" },
    graine: { type: "string", default: "papier", description: "Changer ce mot change la forme des plis" },
  },
});
