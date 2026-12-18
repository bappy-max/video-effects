import { Audio } from "@remotion/media";
import { Interactive, interpolate, useVideoConfig } from "remotion";

type SonImprimanteProps = {
  readonly sonUrl?: string;
  readonly volume?: number;
  readonly fonduSortie?: number;
};

// Bruitage « Imprimante » : un son seul, rien ne s'affiche à l'écran.
const SonImprimanteInner = ({ sonUrl, volume = 0.52, fonduSortie = 3 }: SonImprimanteProps) => {
  const { durationInFrames } = useVideoConfig();
  if (!sonUrl) {
    return null;
  }
  // Fondu sur les dernières images : raccourcir l'effet coupe le son sans clic.
  const debutFondu = Math.max(0, durationInFrames - Math.max(1, fonduSortie));
  return (
    <Audio
      name="Son"
      src={sonUrl}
      volume={(image) =>
        volume *
        interpolate(image, [debutFondu, Math.max(debutFondu + 1, durationInFrames)], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

export const SonImprimante = Interactive.create({
  Component: SonImprimanteInner,
  layout: "absolute-fill",
  schema: {
    sonUrl: { type: "asset", assetType: "audio", default: undefined, description: "Le fichier son" },
    volume: {
      type: "number",
      default: 0.52,
      min: 0,
      max: 4,
      step: 0.01,
      description: "Volume (1 = le fichier tel quel ; le défaut équilibre ce son avec les autres)",
      hiddenFromList: true,
    },
    fonduSortie: {
      type: "number",
      default: 3,
      min: 0,
      integer: true,
      description: "Images de fondu à la fin de l'effet",
      hiddenFromList: true,
    },
  },
});
