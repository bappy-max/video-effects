import { useId } from "react";
import { Video } from "@remotion/media";
import {
  Freeze,
  Interactive,
  random,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Point = readonly [number, number];

// Ligne déchirée de (x0, y0) à (x1, y1) : un grand méandre et de petites dents.
// Avec `ancree`, le dernier point tombe exactement sur (x1, y1) pour rejoindre une autre déchirure.
const ligneDechiree = (
  [x0, y0]: Point,
  [x1, y1]: Point,
  graine: string,
  ancree: boolean,
): Point[] => {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const longueur = Math.hypot(dx, dy);
  const perpendiculaireX = -dy / longueur;
  const perpendiculaireY = dx / longueur;
  const nombre = Math.max(2, Math.ceil(longueur / 18));
  const phase1 = random(`${graine}-phase1`) * Math.PI * 2;
  const phase2 = random(`${graine}-phase2`) * Math.PI * 2;
  const amplitude = longueur * 0.045;

  return Array.from({ length: nombre + 1 }, (_, i) => {
    const t = i / nombre;
    const enveloppe = ancree ? Math.sin(Math.PI * t) : 1;
    const meandre =
      (Math.sin(t * Math.PI * 2.2 + phase1) +
        0.4 * Math.sin(t * Math.PI * 5.3 + phase2)) *
      amplitude;
    const dent = (random(`${graine}-${i}`) * 2 - 1) * 8;
    const decalage = ancree && i === nombre ? 0 : (meandre + dent) * enveloppe;
    return [
      x0 + dx * t + perpendiculaireX * decalage,
      y0 + dy * t + perpendiculaireY * decalage,
    ] as const;
  });
};

const enTexte = (points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const centre = (points: Point[]): Point => {
  const somme = points.reduce(([sx, sy], [x, y]) => [sx + x, sy + y], [0, 0]);
  return [somme[0] / points.length, somme[1] / points.length];
};

// Grain, rayures verticales et coins sombres d'une vieille pellicule, recalculés à chaque image.
const FilmAncien = ({ largeur, hauteur }: { largeur: number; hauteur: number }) => {
  const frame = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const rayures = Array.from({ length: 3 }, (_, i) => ({
    x: random(`rayure-x-${frame}-${i}`) * largeur,
    visible: random(`rayure-v-${frame}-${i}`) > 0.35,
    clair: random(`rayure-c-${frame}-${i}`) > 0.5,
  }));
  return (
    <svg
      width={largeur}
      height={hauteur}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 50} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <radialGradient id={`coins-${id}`} cx="50%" cy="50%" r="75%">
          <stop offset="55%" stopColor="#000000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <rect width={largeur} height={hauteur} filter={`url(#grain-${id})`} opacity={0.22} style={{ mixBlendMode: "overlay" }} />
      {rayures.map((rayure, i) =>
        rayure.visible ? (
          <rect
            key={i}
            x={rayure.x}
            y={0}
            width={2}
            height={hauteur}
            fill={rayure.clair ? "#ffffff" : "#000000"}
            opacity={0.35}
          />
        ) : null,
      )}
      <rect width={largeur} height={hauteur} fill={`url(#coins-${id})`} />
    </svg>
  );
};

type DechirureEntreVideosProps = {
  readonly videoAUrl?: string;
  readonly videoBUrl?: string;
  readonly attente?: number;
  readonly dureeEnvol?: number;
  readonly imagesParPose?: number;
  readonly couleurBord?: string;
  readonly filmAncien?: boolean;
  readonly graine?: string;
};

const FISSURE = 2;

const DechirureEntreVideosInner = ({
  videoAUrl,
  videoBUrl,
  attente = 20,
  dureeEnvol = 8,
  imagesParPose = 2,
  couleurBord = "#ffffff",
  filmAncien = true,
  graine = "dechirure",
}: DechirureEntreVideosProps) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  // Si l'effet est raccourci, l'attente diminue d'abord, puis l'envol.
  const envol = Math.max(1, Math.min(dureeEnvol, durationInFrames - FISSURE));
  const debutFissure = Math.max(0, Math.min(attente, durationInFrames - FISSURE - envol));
  const debutEnvol = debutFissure + FISSURE;
  const dechire = frame >= debutFissure;
  const fini = frame >= debutEnvol + envol;

  // Une déchirure principale de haut en bas, une seconde qui part du bord gauche et la rejoint.
  const marge = 80;
  const principale = ligneDechiree(
    [width * 0.6, -marge],
    [width * 0.47, height + marge],
    `${graine}-principale`,
    false,
  );
  const jonction = Math.round(principale.length * 0.55);
  const seconde = ligneDechiree(
    [-marge, height * 0.5],
    principale[jonction],
    `${graine}-seconde`,
    true,
  );
  const morceaux = [
    {
      points: [[-marge, -marge] as const, ...principale.slice(0, jonction + 1), ...seconde.slice(0, -1).reverse()],
      vers: [-0.55 * width, -0.55 * height],
      tour: -18,
    },
    {
      points: [...seconde, ...principale.slice(jonction + 1), [-marge, height + marge] as const],
      vers: [-0.35 * width, 0.75 * height],
      tour: 14,
    },
    {
      points: [...principale, [width + marge, height + marge] as const, [width + marge, -marge] as const],
      vers: [0.95 * width, 0.15 * height],
      tour: 10,
    },
  ];

  const fissure = dechire && frame < debutEnvol;
  // Animation par à-coups : une nouvelle pose toutes les `imagesParPose` images.
  const pose = Math.max(1, imagesParPose);
  const imagePosee = Math.floor((frame - debutEnvol) / pose) * pose;
  const avancee = frame < debutEnvol ? 0 : Math.min(1, (imagePosee + pose * 0.5) / envol) ** 2;

  const videoA = (nom: string) =>
    videoAUrl ? (
      // La première vidéo se fige au moment où elle se déchire.
      <Freeze frame={debutFissure} active={(f) => f >= debutFissure}>
        <Video
          name={nom}
          src={videoAUrl}
          objectFit="cover"
          muted
          style={{ position: "absolute", width: "100%", height: "100%" }}
        />
      </Freeze>
    ) : null;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {videoBUrl ? (
        // La seconde vidéo démarre à son début au moment de la déchirure.
        <Sequence from={debutFissure} layout="none" name="Vidéo B">
          <div style={{ position: "absolute", inset: 0, filter: filmAncien ? "grayscale(1) contrast(1.15)" : undefined }}>
            <Video
              name="Vidéo B"
              src={videoBUrl}
              objectFit="cover"
              muted
              style={{ position: "absolute", width: "100%", height: "100%" }}
            />
          </div>
        </Sequence>
      ) : null}
      {dechire && filmAncien ? <FilmAncien largeur={width} hauteur={height} /> : null}

      {!dechire || fissure ? videoA("Vidéo A") : null}

      {dechire && !fissure && !fini
        ? morceaux.map((morceau, index) => {
            const [cx, cy] = centre(morceau.points);
            const mouvement = {
              position: "absolute" as const,
              inset: 0,
              translate: `${morceau.vers[0] * avancee}px ${morceau.vers[1] * avancee}px`,
              rotate: `${morceau.tour * avancee}deg`,
              transformOrigin: `${cx}px ${cy}px`,
            };
            return (
              <div key={index} style={mouvement}>
                {/* Le bord blanc du papier, sous le morceau de vidéo. */}
                <svg
                  width={width}
                  height={height}
                  style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0px 10px 18px rgba(0, 0, 0, 0.35))" }}
                >
                  <polygon
                    points={enTexte(morceau.points)}
                    fill={couleurBord}
                    stroke={couleurBord}
                    strokeWidth={26}
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: `polygon(${morceau.points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`,
                  }}
                >
                  {videoA(`Vidéo A, morceau ${index + 1}`)}
                </div>
              </div>
            );
          })
        : null}

      {fissure ? (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          {[principale, seconde].map((ligne, index) => (
            <g key={index} fill="none" strokeLinejoin="round">
              <polyline points={enTexte(ligne)} stroke={couleurBord} strokeWidth={30} />
              <polyline points={enTexte(ligne)} stroke="#111111" strokeWidth={16} />
            </g>
          ))}
        </svg>
      ) : null}
    </div>
  );
};

export const DechirureEntreVideos = Interactive.create({
  Component: DechirureEntreVideosInner,
  layout: "absolute-fill",
  schema: {
    videoAUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo qui se déchire",
    },
    videoBUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo révélée dessous",
    },
    attente: {
      type: "number",
      default: 20,
      min: 0,
      integer: true,
      description: "Images où la première vidéo joue avant de se déchirer",
      hiddenFromList: true,
    },
    dureeEnvol: {
      type: "number",
      default: 8,
      min: 1,
      integer: true,
      description: "Images pour que les morceaux sortent de l'écran",
      hiddenFromList: true,
    },
    imagesParPose: {
      type: "number",
      default: 2,
      min: 1,
      integer: true,
      description: "Images par pose (2 : mouvement saccadé façon image par image)",
      hiddenFromList: true,
    },
    couleurBord: {
      type: "color",
      default: "#ffffff",
      description: "Couleur des bords déchirés",
    },
    filmAncien: {
      type: "boolean",
      default: true,
      description: "Seconde vidéo en noir et blanc avec grain et rayures de vieux film",
    },
    graine: {
      type: "string",
      default: "dechirure",
      description: "Changer ce mot change la forme des déchirures",
    },
  },
});
