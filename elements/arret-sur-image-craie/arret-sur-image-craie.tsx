import { useId } from "react";
import { Video } from "@remotion/media";
import {
  Freeze,
  Img,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type ArretSurImageCraieProps = {
  readonly videoUrl?: string;
  readonly sujetUrl?: string;
  readonly imageArret?: number;
  readonly couleurCraie?: string;
  readonly epaisseur?: number;
  readonly fondNoirEtBlanc?: boolean;
  readonly tremblement?: boolean;
};

const ArretSurImageCraieInner = ({
  videoUrl,
  sujetUrl,
  imageArret = 20,
  couleurCraie = "#ffffff",
  epaisseur = 18,
  fondNoirEtBlanc = true,
  tremblement = true,
}: ArretSurImageCraieProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Identifiant du filtre SVG, sans les « : » que React met dans useId().
  const idFiltre = `craie-${useId().replace(/:/g, "")}`;

  // Si l'effet est raccourci, l'arrêt arrive plus tôt pour rester visible.
  const arret = Math.max(0, Math.min(imageArret, durationInFrames - 1));
  const fige = frame >= arret;

  // Le contour grossit en 4 images au moment de l'arrêt.
  const rayon = interpolate(frame, [arret, arret + 4], [0, epaisseur], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Le grain de craie change toutes les 3 images : le trait « vibre » comme un dessin.
  const graine = tremblement ? Math.floor(frame / 3) % 4 : 0;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {videoUrl ? (
        <Freeze frame={arret} active={(f) => f >= arret}>
          <Video
            name="Vidéo"
            src={videoUrl}
            objectFit="cover"
            muted
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              filter: fige && fondNoirEtBlanc ? "grayscale(1) contrast(1.05)" : undefined,
            }}
          />
        </Freeze>
      ) : null}
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id={idFiltre} x="-10%" y="-10%" width="120%" height="120%">
            {/* Silhouette élargie, aux bords ondulés… */}
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={graine + 1} result="ondes" />
            <feMorphology in="SourceAlpha" operator="dilate" radius={rayon * 1.5} result="large" />
            <feDisplacementMap in="large" in2="ondes" scale={epaisseur * 1.2} xChannelSelector="R" yChannelSelector="G" result="bord" />
            <feMorphology in="SourceAlpha" operator="dilate" radius={rayon} result="moyen" />
            <feDisplacementMap in="moyen" in2="ondes" scale={epaisseur * 0.8} xChannelSelector="R" yChannelSelector="G" result="coeur" />
            {/* …au bord extérieur poudreux comme une craie, et plein près du sujet. */}
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={1} seed={graine + 7} result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4 2.6" result="trous" />
            <feComposite in="bord" in2="trous" operator="in" result="bordPoudreux" />
            <feMerge result="bordCraie">
              <feMergeNode in="coeur" />
              <feMergeNode in="bordPoudreux" />
            </feMerge>
            <feFlood floodColor={couleurCraie} result="couleur" />
            <feComposite in="couleur" in2="bordCraie" operator="in" result="contour" />
            <feMerge>
              <feMergeNode in="contour" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      {fige && sujetUrl ? (
        <Img
          name="Sujet détouré"
          src={sujetUrl}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: `url(#${idFiltre})`,
          }}
        />
      ) : null}
    </div>
  );
};

export const ArretSurImageCraie = Interactive.create({
  Component: ArretSurImageCraieInner,
  layout: "absolute-fill",
  schema: {
    videoUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo qui joue puis se fige",
    },
    sujetUrl: {
      type: "asset",
      assetType: "image",
      default: undefined,
      description:
        "Le sujet détouré (PNG transparent) de l'image figée, au même cadrage que la vidéo",
    },
    imageArret: {
      type: "number",
      default: 20,
      min: 0,
      integer: true,
      description: "Image où la vidéo se fige",
      hiddenFromList: true,
    },
    couleurCraie: {
      type: "color",
      default: "#ffffff",
      description: "Couleur du contour",
    },
    epaisseur: {
      type: "number",
      default: 18,
      min: 2,
      description: "Épaisseur du contour en pixels",
      hiddenFromList: true,
    },
    fondNoirEtBlanc: {
      type: "boolean",
      default: true,
      description: "Passer le fond en noir et blanc pendant l'arrêt",
    },
    tremblement: {
      type: "boolean",
      default: true,
      description: "Faire vibrer le trait de craie",
    },
  },
});
