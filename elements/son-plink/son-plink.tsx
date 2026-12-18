import { Audio } from "@remotion/media";
import { Interactive, interpolate, useVideoConfig } from "remotion";

type SonPlinkProps = {
  readonly sonUrl?: string;
  readonly volume?: number;
  readonly fonduSortie?: number;
  readonly demiTons?: number;
};

// Bruitage « Plink » : un son seul, rien ne s'affiche à l'écran.
const SonPlinkInner = ({ sonUrl, volume = 0.46, fonduSortie = 3, demiTons = 0 }: SonPlinkProps) => {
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
      // Un demi-ton plus haut = 6 % plus vite.
      playbackRate={2 ** (demiTons / 12)}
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

export const SonPlink = Interactive.create({
  Component: SonPlinkInner,
  layout: "absolute-fill",
  schema: {
    sonUrl: { type: "asset", assetType: "audio", default: undefined, description: "Le fichier son" },
    volume: {
      type: "number",
      default: 0.46,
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
    demiTons: {
      type: "number",
      default: 0,
      min: -12,
      max: 24,
      step: 1,
      description: "Hauteur en demi-tons (une série qui monte : 0, 1, 2…)",
      hiddenFromList: true,
    },
  },
});
