import { Video } from "@remotion/media";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

type EcranPartageTroisBandesProps = {
  readonly video1Url?: string;
  readonly video2Url?: string;
  readonly video3Url?: string;
  readonly entree?: "directe" | "glissee";
  readonly decalageEntree?: number;
  readonly espace?: number;
  readonly couleurEspace?: string;
};

const DUREE_GLISSEMENT = 8;

const EcranPartageTroisBandesInner = ({
  video1Url,
  video2Url,
  video3Url,
  entree = "glissee",
  decalageEntree = 4,
  espace = 0,
  couleurEspace = "#ffffff",
}: EcranPartageTroisBandesProps) => {
  const frame = useCurrentFrame();
  const sources = [video1Url, video2Url, video3Url];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: espace,
        backgroundColor: couleurEspace,
        overflow: "hidden",
      }}
    >
      {sources.map((source, index) => {
        // En entrée glissée, les bandes arrivent l'une après l'autre, d'un côté puis de l'autre.
        const debut = index * decalageEntree;
        const avancee =
          entree === "glissee"
            ? interpolate(frame, [debut, debut + DUREE_GLISSEMENT], [0, 1], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 1;
        const cote = index % 2 === 0 ? -1 : 1;
        return (
          <div
            key={index}
            style={{
              flex: 1,
              position: "relative",
              overflow: "hidden",
              translate: `${(1 - avancee) * cote * 100}% 0px`,
            }}
          >
            {source ? (
              <Video
                name={`Vidéo ${index + 1}`}
                src={source}
                objectFit="cover"
                muted
                loop
                style={{ position: "absolute", width: "100%", height: "100%" }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

export const EcranPartageTroisBandes = Interactive.create({
  Component: EcranPartageTroisBandesInner,
  layout: "absolute-fill",
  schema: {
    video1Url: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo de la bande du haut",
    },
    video2Url: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo de la bande du milieu",
    },
    video3Url: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo de la bande du bas",
    },
    entree: {
      type: "enum",
      variants: { glissee: {}, directe: {} },
      default: "glissee",
      description: "Bandes qui glissent l'une après l'autre, ou présentes d'emblée",
    },
    decalageEntree: {
      type: "number",
      default: 4,
      min: 0,
      integer: true,
      description: "Images entre l'arrivée de deux bandes (entrée glissée)",
      hiddenFromList: true,
    },
    espace: {
      type: "number",
      default: 0,
      min: 0,
      description: "Espace entre les bandes en pixels",
      hiddenFromList: true,
    },
    couleurEspace: {
      type: "color",
      default: "#ffffff",
      description: "Couleur de l'espace entre les bandes",
    },
  },
});
