import type React from "react";
import { Video } from "@remotion/media";
import { Interactive } from "remotion";

type VideoCarteArrondieProps = {
  readonly videoUrl?: string;
  readonly rayon?: number;
  readonly couperDebut?: number;
  readonly son?: boolean;
  readonly boucle?: boolean;
  readonly style?: React.CSSProperties;
};

const VideoCarteArrondieInner = ({
  videoUrl,
  rayon = 56,
  couperDebut = 0,
  son = false,
  boucle = true,
  style,
}: VideoCarteArrondieProps) => {
  return (
    <div
      style={{
        width: 720,
        height: 560,
        borderRadius: rayon,
        overflow: "hidden",
        backgroundColor: "#d9d3c7",
        ...style,
      }}
    >
      {videoUrl ? (
        <Video
          name="Vidéo"
          src={videoUrl}
          objectFit="cover"
          muted={!son}
          loop={boucle}
          trimBefore={couperDebut > 0 ? couperDebut : undefined}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
    </div>
  );
};

export const VideoCarteArrondie = Interactive.create({
  Component: VideoCarteArrondieInner,
  schema: {
    videoUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo à afficher dans la carte",
    },
    rayon: {
      type: "number",
      default: 56,
      min: 0,
      description: "Arrondi des coins en pixels",
      hiddenFromList: true,
    },
    couperDebut: {
      type: "number",
      default: 0,
      min: 0,
      integer: true,
      description: "Images à couper au début de la vidéo",
      hiddenFromList: true,
    },
    son: {
      type: "boolean",
      default: false,
      description: "Garder le son de la vidéo",
    },
    boucle: {
      type: "boolean",
      default: true,
      description: "Rejouer la vidéo si elle est plus courte que l'effet",
    },
  },
});
