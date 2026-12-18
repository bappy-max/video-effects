import type React from "react";
import { useId } from "react";
import {
  Interactive,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Formes dessinées dans une boîte de -1 à 1.
const etoile = (branches: number, creux: number) =>
  Array.from({ length: branches * 2 }, (_, i) => {
    const angle = (Math.PI * i) / branches - Math.PI / 2;
    const r = i % 2 === 0 ? 1 : creux;
    return `${(Math.cos(angle) * r).toFixed(3)},${(Math.sin(angle) * r).toFixed(3)}`;
  }).join(" ");
const COEUR = "M0 0.95 C-0.9 0.35 -1.05 -0.25 -0.75 -0.6 C-0.45 -0.95 -0.1 -0.75 0 -0.45 C0.1 -0.75 0.45 -0.95 0.75 -0.6 C1.05 -0.25 0.9 0.35 0 0.95 Z";

// Places autour d'un mot posé au centre de la boîte : en haut à gauche, à droite, en bas…
const PLACES = [
  [0.08, 0.18],
  [0.93, 0.72],
  [0.86, 0.12],
  [0.12, 0.84],
  [0.5, 0.06],
  [0.52, 0.95],
  [0.02, 0.5],
  [0.98, 0.42],
];

type AutocollantsSurgissentProps = {
  readonly forme?: "etoiles" | "coeurs" | "etoiles-de-mer";
  readonly couleurs?: string;
  readonly contour?: string;
  readonly carreaux?: boolean;
  readonly nombre?: number;
  readonly taille?: number;
  readonly imagesEntre?: number;
  readonly fretillement?: boolean;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const LARGEUR = 820;
const HAUTEUR = 440;

const AutocollantsSurgissentInner = ({
  forme = "etoiles",
  couleurs = "#f4a6c0, #f5c518, #6aa8f0",
  contour = "#b0304f",
  carreaux = true,
  nombre = 3,
  taille = 150,
  imagesEntre = 5,
  fretillement = true,
  graine = "autocollants",
  style,
}: AutocollantsSurgissentProps) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const id = `carreaux-${useId().replace(/:/g, "")}`;
  const largeur = typeof style?.width === "number" ? style.width : LARGEUR;
  const hauteur = typeof style?.height === "number" ? style.height : HAUTEUR;
  const palette = couleurs
    .split(",")
    .map((couleur) => couleur.trim())
    .filter((couleur) => couleur.length > 0);
  const total = Math.max(0, Math.min(PLACES.length, Math.round(nombre)));
  // Si l'effet est raccourci, les autocollants arrivent plus vite.
  const pas = Math.max(0, Math.min(imagesEntre, Math.floor((durationInFrames - 6) / Math.max(1, total))));

  return (
    <div style={{ width: LARGEUR, height: HAUTEUR, position: "relative", ...style }}>
      <svg width={largeur} height={hauteur} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <pattern id={id} width={0.5} height={0.5} patternUnits="userSpaceOnUse">
            <rect width={0.25} height={0.25} fill="#ffffff" opacity={0.55} />
            <rect x={0.25} y={0.25} width={0.25} height={0.25} fill="#ffffff" opacity={0.55} />
          </pattern>
        </defs>
        {Array.from({ length: total }, (_, i) => {
          const debut = i * pas;
          // Chaque autocollant surgit avec un petit rebond, en tournant un peu.
          const pop = spring({ frame: frame - debut, fps, config: { damping: 9, stiffness: 180 } });
          if (frame < debut) {
            return null;
          }
          const [px, py] = PLACES[i];
          const echelle = (taille / 2) * (0.8 + random(`${graine}-t-${i}`) * 0.4);
          const penche = (random(`${graine}-a-${i}`) * 2 - 1) * 20;
          // Puis il frétille par à-coups, une pose toutes les 4 images.
          const pose = Math.floor((frame - debut) / 4);
          const frisson = fretillement ? (pose % 2 === 0 ? -6 : 6) : 0;
          const angle = penche + interpolate(pop, [0, 1], [-40, 0]) + (frame - debut > 8 ? frisson : 0);
          const couleur = palette.length > 0 ? palette[i % palette.length] : "#f5c518";
          const dessin =
            forme === "coeurs" ? (
              <path d={COEUR} />
            ) : (
              <polygon points={forme === "etoiles" ? etoile(5, 0.48) : etoile(5, 0.3)} />
            );
          return (
            <g
              key={i}
              transform={`translate(${px * largeur} ${py * hauteur}) rotate(${angle}) scale(${echelle * pop})`}
              style={{ filter: "drop-shadow(0px 3px 4px rgba(0, 0, 0, 0.25))" }}
            >
              <g fill={couleur} stroke={contour} strokeWidth={0.08} strokeLinejoin="round">
                {dessin}
              </g>
              {/* Le premier autocollant peut être « à carreaux », comme du tissu vichy. */}
              {carreaux && i === 0 ? (
                <g fill={`url(#${id})`} stroke="none">
                  {dessin}
                </g>
              ) : null}
              {forme === "etoiles-de-mer"
                ? [0, 1, 2, 3, 4].map((branche) => {
                    const a = (Math.PI * 2 * branche) / 5 - Math.PI / 2;
                    return (
                      <circle key={branche} cx={Math.cos(a) * 0.45} cy={Math.sin(a) * 0.45} r={0.06} fill="#ffffff" opacity={0.7} />
                    );
                  })
                : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const AutocollantsSurgissent = Interactive.create({
  Component: AutocollantsSurgissentInner,
  schema: {
    forme: {
      type: "enum",
      variants: { etoiles: {}, coeurs: {}, "etoiles-de-mer": {} },
      default: "etoiles",
      description: "Forme des autocollants",
    },
    couleurs: {
      type: "string",
      default: "#f4a6c0, #f5c518, #6aa8f0",
      description: "Couleurs des autocollants, séparées par des virgules (elles tournent)",
    },
    contour: { type: "color", default: "#b0304f", description: "Couleur du contour" },
    carreaux: { type: "boolean", default: true, description: "Premier autocollant à carreaux" },
    nombre: {
      type: "number",
      default: 3,
      min: 1,
      max: 8,
      integer: true,
      description: "Nombre d'autocollants (1 à 8)",
      hiddenFromList: true,
    },
    taille: {
      type: "number",
      default: 150,
      min: 10,
      description: "Taille moyenne d'un autocollant en pixels",
      hiddenFromList: true,
    },
    imagesEntre: {
      type: "number",
      default: 5,
      min: 0,
      integer: true,
      description: "Images entre l'arrivée de deux autocollants",
      hiddenFromList: true,
    },
    fretillement: { type: "boolean", default: true, description: "Faire frétiller les autocollants" },
    graine: { type: "string", default: "autocollants", description: "Changer ce mot change tailles et inclinaisons" },
  },
});
