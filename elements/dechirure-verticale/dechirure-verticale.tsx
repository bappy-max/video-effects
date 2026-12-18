import { Video } from "@remotion/media";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Point = readonly [number, number];

// Bord déchiré vertical, de haut en bas, autour de l'abscisse x : petites dents et léger méandre.
const bordDechire = (x: number, hauteur: number, graine: string): Point[] => {
  const nombre = Math.ceil(hauteur / 22);
  const phase = random(`${graine}-phase`) * Math.PI * 2;
  return Array.from({ length: nombre + 1 }, (_, i) => {
    const t = i / nombre;
    const meandre = Math.sin(t * Math.PI * 3 + phase) * 18;
    const dent = (random(`${graine}-${i}`) * 2 - 1) * 9;
    return [x + meandre + dent, t * hauteur] as const;
  });
};

const enPolygone = (points: Point[]) =>
  `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;

type DechirureVerticaleProps = {
  readonly videoAUrl?: string;
  readonly videoBUrl?: string;
  readonly attente?: number;
  readonly dureeOuverture?: number;
  readonly couleurBord?: string;
  readonly noirEtBlancPendant?: boolean;
  readonly graine?: string;
};

const DechirureVerticaleInner = ({
  videoAUrl,
  videoBUrl,
  attente = 20,
  dureeOuverture = 12,
  couleurBord = "#ffffff",
  noirEtBlancPendant = true,
  graine = "verticale",
}: DechirureVerticaleProps) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const ouverture = Math.max(1, Math.min(dureeOuverture, durationInFrames - 1));
  const debut = Math.max(0, Math.min(attente, durationInFrames - 1 - ouverture));
  // La fente s'ouvre doucement puis les deux moitiés filent vers les bords.
  const ecart = interpolate(frame, [debut, debut + ouverture], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ouverte = frame >= debut + ouverture;
  const decalage = ecart * (width / 2 + 120);

  // Les deux bords ne sont pas identiques : la feuille se déchire, elle ne se coupe pas.
  const bordGauche = bordDechire(width / 2, height, `${graine}-g`);
  const bordDroit = bordDechire(width / 2, height, `${graine}-d`);
  const moitieGauche = [[-60, 0] as const, ...bordGauche, [-60, height] as const];
  const moitieDroite = [[width + 60, 0] as const, ...bordDroit, [width + 60, height] as const];

  const videoA = (nom: string) =>
    videoAUrl ? (
      <Video name={nom} src={videoAUrl} objectFit="cover" muted style={{ position: "absolute", width: "100%", height: "100%" }} />
    ) : null;

  const moitie = (points: Point[], sens: number, nom: string) => (
    <div style={{ position: "absolute", inset: 0, translate: `${sens * decalage}px 0px` }}>
      {/* Le bord de papier blanc dépasse un peu de la moitié de vidéo. */}
      <div style={{ position: "absolute", inset: 0, backgroundColor: couleurBord, clipPath: enPolygone(points.map(([x, y]) => [x - sens * 14, y] as const)) }} />
      <div style={{ position: "absolute", inset: 0, clipPath: enPolygone(points) }}>{videoA(nom)}</div>
    </div>
  );

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", backgroundColor: "#000000" }}>
      {videoBUrl ? (
        <Sequence from={debut} layout="none" name="Vidéo B">
          <div
            style={{
              position: "absolute",
              inset: 0,
              filter: noirEtBlancPendant && !ouverte ? "grayscale(1) contrast(1.3)" : undefined,
            }}
          >
            <Video name="Vidéo B" src={videoBUrl} objectFit="cover" muted style={{ position: "absolute", width: "100%", height: "100%" }} />
          </div>
        </Sequence>
      ) : null}
      {frame < debut
        ? videoA("Vidéo A")
        : ouverte
          ? null
          : [moitie(moitieGauche, -1, "Vidéo A, gauche"), moitie(moitieDroite, 1, "Vidéo A, droite")].map((element, i) => (
              <div key={i}>{element}</div>
            ))}
    </div>
  );
};

export const DechirureVerticale = Interactive.create({
  Component: DechirureVerticaleInner,
  layout: "absolute-fill",
  schema: {
    videoAUrl: { type: "asset", assetType: "video", default: undefined, description: "La vidéo qui se déchire" },
    videoBUrl: { type: "asset", assetType: "video", default: undefined, description: "La vidéo révélée dans la fente" },
    attente: {
      type: "number",
      default: 20,
      min: 0,
      integer: true,
      description: "Images de la première vidéo avant la déchirure",
      hiddenFromList: true,
    },
    dureeOuverture: {
      type: "number",
      default: 12,
      min: 1,
      integer: true,
      description: "Images pour que la fente s'ouvre en grand",
      hiddenFromList: true,
    },
    couleurBord: { type: "color", default: "#ffffff", description: "Couleur des bords déchirés" },
    noirEtBlancPendant: {
      type: "boolean",
      default: true,
      description: "Seconde vidéo en noir et blanc tant que la fente s'ouvre",
    },
    graine: { type: "string", default: "verticale", description: "Changer ce mot change la forme de la déchirure" },
  },
});
