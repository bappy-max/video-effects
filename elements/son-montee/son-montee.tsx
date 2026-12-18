import { Audio } from "@remotion/media";
import { Interactive, interpolate, useVideoConfig } from "remotion";

type SonMonteeProps = {
  readonly sonUrl?: string;
  readonly volume?: number;
  readonly fonduSortie?: number;
};

// Bruitage « Montée de tension » : un son seul, rien ne s'affiche à l'écran.
const SonMonteeInner = ({ sonUrl, volume = 0.79, fonduSortie = 3 }: SonMonteeProps) => {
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

export const SonMontee = Interactive.create({
  Component: SonMonteeInner,
  layout: "absolute-fill",
  schema: {
    sonUrl: { type: "asset", assetType: "audio", default: undefined, description: "Le fichier son" },
    volume: {
      type: "number",
      default: 0.79,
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
