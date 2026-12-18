import { Video } from "@remotion/media";
import { Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";

type TransitionTourbillonProps = {
  readonly videoAUrl?: string;
  readonly videoBUrl?: string;
  readonly attente?: number;
  readonly duree?: number;
  readonly angle?: number;
  readonly flou?: number;
};

const TransitionTourbillonInner = ({
  videoAUrl,
  videoBUrl,
  attente = 20,
  duree = 10,
  angle = 30,
  flou = 24,
}: TransitionTourbillonProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Si l'effet est raccourci, l'attente diminue d'abord, puis la transition.
  const transition = Math.max(2, Math.min(duree, durationInFrames));
  const debut = Math.max(0, Math.min(attente, durationInFrames - transition));
  const coupe = debut + Math.floor(transition / 2);

  // Avant la coupe : la vidéo A tourne, grossit et se brouille de plus en plus vite.
  const aller = interpolate(frame, [debut, coupe], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Après la coupe : la vidéo B arrive en finissant le tour, et le flou retombe.
  const retour = interpolate(frame, [coupe, debut + transition], [1, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const avantCoupe = frame < coupe;
  const force = avantCoupe ? aller : retour;
  const rotation = avantCoupe ? aller * angle : -retour * angle;

  const calque = {
    position: "absolute" as const,
    inset: 0,
    rotate: `${rotation}deg`,
    // Agrandie pour que les coins ne laissent jamais voir le fond pendant la rotation.
    scale: String(1 + force * 0.35 + Math.abs(rotation) / 90),
    filter: force > 0 ? `blur(${force * flou}px)` : undefined,
  };

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", backgroundColor: "#000000" }}>
      {avantCoupe && videoAUrl ? (
        <div style={calque}>
          <Video name="Vidéo A" src={videoAUrl} objectFit="cover" muted style={{ position: "absolute", width: "100%", height: "100%" }} />
        </div>
      ) : null}
      {videoBUrl ? (
        // La seconde vidéo démarre à son début au moment de la coupe.
        <Sequence from={coupe} layout="none" name="Vidéo B">
          <div style={calque}>
            <Video name="Vidéo B" src={videoBUrl} objectFit="cover" muted style={{ position: "absolute", width: "100%", height: "100%" }} />
          </div>
        </Sequence>
      ) : null}
    </div>
  );
};

export const TransitionTourbillon = Interactive.create({
  Component: TransitionTourbillonInner,
  layout: "absolute-fill",
  schema: {
    videoAUrl: { type: "asset", assetType: "video", default: undefined, description: "La première vidéo" },
    videoBUrl: { type: "asset", assetType: "video", default: undefined, description: "La seconde vidéo" },
    attente: {
      type: "number",
      default: 20,
      min: 0,
      integer: true,
      description: "Images de la première vidéo avant la transition",
      hiddenFromList: true,
    },
    duree: {
      type: "number",
      default: 10,
      min: 2,
      integer: true,
      description: "Images de la transition",
      hiddenFromList: true,
    },
    angle: {
      type: "number",
      default: 30,
      description: "Angle du tourbillon en degrés (négatif : dans l'autre sens)",
      hiddenFromList: true,
    },
    flou: {
      type: "number",
      default: 24,
      min: 0,
      description: "Flou maximal en pixels",
      hiddenFromList: true,
    },
  },
});
