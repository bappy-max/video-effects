import { Video } from "@remotion/media";
import { Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type CalqueTransparentDefileProps = {
  readonly videoUrl?: string;
  readonly calqueUrl?: string;
  readonly opacite?: number;
  readonly glissement?: number;
  readonly dureeFondu?: number;
};

const CalqueTransparentDefileInner = ({
  videoUrl,
  calqueUrl,
  opacite = 0.5,
  glissement = 160,
  dureeFondu = 6,
}: CalqueTransparentDefileProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Le calque apparaît en fondu, reste, puis disparaît en fondu ; les deux fondus se
  // partagent la durée si l'effet est très court.
  const fondu = Math.max(1, Math.min(dureeFondu, Math.floor(durationInFrames / 2)));
  const entree = interpolate(frame, [0, fondu], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sortie = interpolate(
    frame,
    [durationInFrames - fondu, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Le calque monte lentement pendant tout l'effet, comme un écran que l'on fait défiler.
  const decalage = interpolate(frame, [0, durationInFrames], [glissement / 2, -glissement / 2]);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {videoUrl ? (
        <Video
          name="Vidéo du dessous"
          src={videoUrl}
          objectFit="cover"
          muted
          loop
          style={{ position: "absolute", width: "100%", height: "100%" }}
        />
      ) : null}
      {calqueUrl ? (
        <Video
          name="Calque transparent"
          src={calqueUrl}
          objectFit="cover"
          muted
          loop
          style={{
            position: "absolute",
            left: 0,
            // Plus haut que l'écran, pour que le glissement ne laisse jamais de bord vide.
            top: -glissement / 2,
            width: "100%",
            height: `calc(100% + ${glissement}px)`,
            opacity: opacite * Math.min(entree, sortie),
            translate: `0px ${decalage}px`,
          }}
        />
      ) : null}
    </div>
  );
};

export const CalqueTransparentDefile = Interactive.create({
  Component: CalqueTransparentDefileInner,
  layout: "absolute-fill",
  schema: {
    videoUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo du dessous",
    },
    calqueUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo posée par-dessus, en transparence",
    },
    opacite: {
      type: "number",
      default: 0.5,
      min: 0,
      max: 1,
      description: "Opacité du calque (0 : invisible ; 1 : opaque)",
      hiddenFromList: true,
    },
    glissement: {
      type: "number",
      default: 160,
      min: 0,
      description: "Distance en pixels dont le calque monte pendant l'effet",
      hiddenFromList: true,
    },
    dureeFondu: {
      type: "number",
      default: 6,
      min: 1,
      integer: true,
      description: "Images du fondu d'entrée et de sortie du calque",
      hiddenFromList: true,
    },
  },
});
