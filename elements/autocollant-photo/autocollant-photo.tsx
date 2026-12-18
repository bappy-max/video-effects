import type React from "react";
import { useId } from "react";
import { loadFont as chargerIndieFlower } from "@remotion/google-fonts/IndieFlower";
import { Img, Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerIndieFlower("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});

type AutocollantPhotoProps = {
  readonly photoUrl?: string;
  readonly titre?: string;
  readonly couleurTitre?: string;
  readonly contour?: boolean;
  readonly couleurContour?: string;
  readonly epaisseurContour?: number;
  readonly flotter?: boolean;
  readonly style?: React.CSSProperties;
};

const AutocollantPhotoInner = ({
  photoUrl,
  titre = "Ma maison",
  couleurTitre = "#8ee8f0",
  contour = true,
  couleurContour = "#ffffff",
  epaisseurContour = 10,
  flotter = true,
  style,
}: AutocollantPhotoProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = `autocollant-${useId().replace(/:/g, "")}`;
  // L'autocollant surgit en tournant un peu, puis flotte doucement.
  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 170 } });
  const flottement = flotter ? Math.sin((frame / fps) * Math.PI * 1.2) : 0;

  return (
    <div style={{ width: 460, height: 520, position: "relative", ...style }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          {/* Un bord net autour de l'image détourée, comme un autocollant découpé. */}
          <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={epaisseurContour} result="large" />
            <feFlood floodColor={couleurContour} />
            <feComposite in2="large" operator="in" result="bord" />
            <feMerge>
              <feMergeNode in="bord" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          scale: String(pop),
          rotate: `${interpolate(pop, [0, 1], [-25, -4]) + flottement * 3}deg`,
          translate: `0px ${flottement * 10}px`,
        }}
      >
        {photoUrl ? (
          <Img
            name="Photo détourée"
            src={photoUrl}
            style={{
              width: "80%",
              height: "75%",
              objectFit: "contain",
              filter: `${contour ? `url(#${id}) ` : ""}drop-shadow(0px 8px 14px rgba(0, 0, 0, 0.3))`,
            }}
          />
        ) : null}
        {titre ? (
          <div
            style={{
              color: couleurTitre,
              fontFamily: police,
              fontSize: 54,
              letterSpacing: 6,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              textShadow: "0px 3px 8px rgba(0, 0, 0, 0.35)",
            }}
          >
            {titre}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const AutocollantPhoto = Interactive.create({
  Component: AutocollantPhotoInner,
  schema: {
    photoUrl: {
      type: "asset",
      assetType: "image",
      default: undefined,
      description: "L'image détourée (PNG transparent)",
    },
    titre: { type: "string", default: "Ma maison", description: "Petit titre sous l'image (vide : aucun)" },
    couleurTitre: { type: "color", default: "#8ee8f0", description: "Couleur du titre" },
    contour: { type: "boolean", default: true, description: "Bord blanc d'autocollant autour de l'image" },
    couleurContour: { type: "color", default: "#ffffff", description: "Couleur du bord" },
    epaisseurContour: {
      type: "number",
      default: 10,
      min: 0,
      description: "Épaisseur du bord en pixels",
      hiddenFromList: true,
    },
    flotter: { type: "boolean", default: true, description: "Faire flotter doucement l'autocollant" },
  },
});
