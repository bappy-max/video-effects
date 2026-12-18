import { useId } from "react";
import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type PapierQuiSeDeplieProps = {
  readonly couleur?: string;
  readonly attente?: number;
  readonly dureeDepliage?: number;
  readonly graine?: string;
};

const POINTES = 18;

const PapierQuiSeDeplieInner = ({
  couleur = "#ffffff",
  attente = 0,
  dureeDepliage = 10,
  graine = "papier",
}: PapierQuiSeDeplieProps) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const id = `froisse-${useId().replace(/:/g, "")}`;

  // Si l'effet est raccourci, l'attente diminue d'abord, puis le dépliage.
  const duree = Math.max(1, Math.min(dureeDepliage, durationInFrames - 1));
  const debut = Math.max(0, Math.min(attente, durationInFrames - 1 - duree));
  if (frame < debut) {
    return null;
  }
  const t = interpolate(frame, [debut, debut + duree], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Une boule de papier aux bords cassés, qui grossit en s'aplatissant jusqu'à couvrir l'écran.
  const diagonale = Math.hypot(width, height);
  const rayonMoyen = interpolate(t, [0, 1], [diagonale * 0.06, diagonale * 0.75]);
  const cassure = interpolate(t, [0, 1], [0.35, 0.05]);
  const tour = interpolate(t, [0, 1], [-25, 0]);
  const cx = width / 2;
  const cy = interpolate(t, [0, 1], [height * 0.62, height / 2]);
  const points = Array.from({ length: POINTES }, (_, i) => {
    const angle = (Math.PI * 2 * i) / POINTES + (tour * Math.PI) / 180;
    const r = rayonMoyen * (1 - cassure + random(`${graine}-${i}`) * cassure * 2);
    return `${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r * 1.15).toFixed(1)}`;
  }).join(" ");
  // Les plis s'effacent à mesure que la feuille se déplie.
  const relief = interpolate(t, [0, 1], [9, 1.5]);

  return (
    <svg width={width} height={height}>
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feTurbulence type="turbulence" baseFrequency={0.012} numOctaves={4} seed={7} result="plis" />
          <feDiffuseLighting in="plis" surfaceScale={relief} diffuseConstant={1.2} lightingColor="#ffffff" result="relief">
            <feDistantLight azimuth={225} elevation={60} />
          </feDiffuseLighting>
          <feFlood floodColor={couleur} result="teinte" />
          <feBlend in="teinte" in2="relief" mode="multiply" result="papier" />
          <feComposite in="papier" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
      <polygon
        points={points}
        fill="#000000"
        style={{ filter: `url(#${id}) drop-shadow(0px 12px 24px rgba(0, 0, 0, 0.3))` }}
      />
    </svg>
  );
};

export const PapierQuiSeDeplie = Interactive.create({
  Component: PapierQuiSeDeplieInner,
  layout: "absolute-fill",
  schema: {
    couleur: { type: "color", default: "#ffffff", description: "Couleur de la feuille" },
    attente: {
      type: "number",
      default: 0,
      min: 0,
      integer: true,
      description: "Images avant l'arrivée de la boule de papier",
      hiddenFromList: true,
    },
    dureeDepliage: {
      type: "number",
      default: 10,
      min: 1,
      integer: true,
      description: "Images pour que la feuille se déplie et couvre l'écran",
      hiddenFromList: true,
    },
    graine: { type: "string", default: "papier", description: "Changer ce mot change la forme de la boule" },
  },
});
