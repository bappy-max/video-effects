import { Interactive, random, useCurrentFrame, useVideoConfig } from "remotion";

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
    // Une déchirure ancrée s'aplatit vers ses extrémités pour tomber pile sur la jonction.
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

type TransitionPapierDechireProps = {
  readonly couleur?: string;
  readonly couleurBord?: string;
  readonly attente?: number;
  readonly dureeEnvol?: number;
  readonly imagesParPose?: number;
  readonly graine?: string;
};

const FISSURE = 2;

const TransitionPapierDechireInner = ({
  couleur = "#4c010e",
  couleurBord = "#ffffff",
  attente = 15,
  dureeEnvol = 8,
  imagesParPose = 2,
  graine = "papier",
}: TransitionPapierDechireProps) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  // Si l'effet est raccourci, l'attente diminue d'abord, puis l'envol.
  const envol = Math.max(1, Math.min(dureeEnvol, durationInFrames - FISSURE));
  const debutFissure = Math.max(
    0,
    Math.min(attente, durationInFrames - FISSURE - envol),
  );
  const debutEnvol = debutFissure + FISSURE;

  if (frame >= debutEnvol + envol) {
    return null;
  }

  if (frame < debutFissure) {
    return (
      <div
        style={{ width: "100%", height: "100%", backgroundColor: couleur }}
      />
    );
  }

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
      points: [
        [-marge, -marge] as const,
        ...principale.slice(0, jonction + 1),
        ...seconde.slice(0, -1).reverse(),
      ],
      vers: [-0.55 * width, -0.55 * height],
      tour: -18,
    },
    {
      points: [
        ...seconde,
        ...principale.slice(jonction + 1),
        [-marge, height + marge] as const,
      ],
      vers: [-0.35 * width, 0.75 * height],
      tour: 14,
    },
    {
      points: [
        ...principale,
        [width + marge, height + marge] as const,
        [width + marge, -marge] as const,
      ],
      vers: [0.95 * width, 0.15 * height],
      tour: 10,
    },
  ];

  const fissure = frame < debutEnvol;
  // Animation par à-coups : une nouvelle pose toutes les `imagesParPose` images.
  const pose = Math.max(1, imagesParPose);
  const imagePosee = Math.floor((frame - debutEnvol) / pose) * pose;
  // Les morceaux se décollent lentement puis accélèrent hors de l'écran.
  const avancee = fissure
    ? 0
    : Math.min(1, (imagePosee + pose * 0.5) / envol) ** 2;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {morceaux.map((morceau, index) => {
        const [cx, cy] = centre(morceau.points);
        const transformation = `translate(${morceau.vers[0] * avancee} ${morceau.vers[1] * avancee}) rotate(${morceau.tour * avancee} ${cx} ${cy})`;
        return (
          <g
            key={index}
            transform={transformation}
            style={{
              filter: fissure
                ? undefined
                : "drop-shadow(0px 10px 18px rgba(0, 0, 0, 0.35))",
            }}
          >
            {/* Le bord blanc du papier déchiré, puis la face colorée par-dessus. */}
            <polygon
              points={enTexte(morceau.points)}
              fill={couleurBord}
              stroke={couleurBord}
              strokeWidth={fissure ? 0 : 26}
              strokeLinejoin="round"
            />
            <polygon points={enTexte(morceau.points)} fill={couleur} />
          </g>
        );
      })}
      {fissure
        ? [principale, seconde].map((ligne, index) => (
            <g key={index} fill="none" strokeLinejoin="round">
              <polyline
                points={enTexte(ligne)}
                stroke={couleurBord}
                strokeWidth={30}
              />
              <polyline
                points={enTexte(ligne)}
                stroke="#111111"
                strokeWidth={16}
              />
            </g>
          ))
        : null}
    </svg>
  );
};

export const TransitionPapierDechire = Interactive.create({
  Component: TransitionPapierDechireInner,
  layout: "absolute-fill",
  schema: {
    couleur: {
      type: "color",
      default: "#4c010e",
      description: "Couleur de la feuille qui se déchire",
    },
    couleurBord: {
      type: "color",
      default: "#ffffff",
      description: "Couleur des bords déchirés",
    },
    attente: {
      type: "number",
      default: 15,
      min: 0,
      integer: true,
      description: "Images où la feuille reste entière avant de se déchirer",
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
      description:
        "Images par pose (2 : mouvement saccadé façon image par image)",
      hiddenFromList: true,
    },
    graine: {
      type: "string",
      default: "papier",
      description: "Changer ce mot change la forme des déchirures",
    },
  },
});
