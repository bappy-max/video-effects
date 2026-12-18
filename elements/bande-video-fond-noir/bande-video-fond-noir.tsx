import { Video } from "@remotion/media";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type BandeVideoFondNoirProps = {
  readonly videoUrl?: string;
  readonly hauteurBande?: number;
  readonly position?: number;
  readonly cadrage?: number;
  readonly couleurFond?: string;
  readonly dureeOuverture?: number;
};

const BandeVideoFondNoirInner = ({
  videoUrl,
  hauteurBande = 600,
  position = 0.5,
  cadrage = 0.4,
  couleurFond = "#000000",
  dureeOuverture = 6,
}: BandeVideoFondNoirProps) => {
  const frame = useCurrentFrame();
  const { height, durationInFrames } = useVideoConfig();
  // La bande s'ouvre depuis une fine ligne, comme un rideau de cinéma.
  const ouverture = Math.max(0, Math.min(dureeOuverture, durationInFrames - 1));
  const avancee =
    ouverture === 0
      ? 1
      : interpolate(frame, [0, ouverture], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const hauteur = hauteurBande * avancee;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", backgroundColor: couleurFond }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: height * position - hauteur / 2,
          height: hauteur,
          overflow: "hidden",
        }}
      >
        {videoUrl ? (
          <Video
            name="Vidéo"
            src={videoUrl}
            objectFit="cover"
            muted
            loop
            // La vidéo garde la taille de l'écran : la bande en montre une tranche, choisie par `cadrage`.
            style={{
              position: "absolute",
              left: 0,
              top: (hauteur - hauteurBande) / 2 - cadrage * Math.max(0, height - hauteurBande),
              width: "100%",
              height,
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

export const BandeVideoFondNoir = Interactive.create({
  Component: BandeVideoFondNoirInner,
  layout: "absolute-fill",
  schema: {
    videoUrl: { type: "asset", assetType: "video", default: undefined, description: "La vidéo de la bande" },
    hauteurBande: {
      type: "number",
      default: 600,
      min: 50,
      description: "Hauteur de la bande en pixels",
      hiddenFromList: true,
    },
    position: {
      type: "number",
      default: 0.5,
      min: 0,
      max: 1,
      description: "Place de la bande dans l'écran (0 : en haut ; 1 : en bas)",
      hiddenFromList: true,
    },
    cadrage: {
      type: "number",
      default: 0.4,
      min: 0,
      max: 1,
      description: "Partie de la vidéo montrée dans la bande (0 : le haut ; 1 : le bas)",
      hiddenFromList: true,
    },
    couleurFond: { type: "color", default: "#000000", description: "Couleur autour de la bande" },
    dureeOuverture: {
      type: "number",
      default: 6,
      min: 0,
      integer: true,
      description: "Images pour que la bande s'ouvre (0 : ouverte d'emblée)",
      hiddenFromList: true,
    },
  },
});
