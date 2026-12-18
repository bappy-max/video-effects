import type React from "react";
import { Video } from "@remotion/media";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import { Interactive, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["500", "600"],
  subsets: ["latin", "latin-ext"],
});

type TelephoneVideoProps = {
  readonly videoUrl?: string;
  readonly heure?: string;
  readonly date?: string;
  readonly imageVideo?: number;
  readonly couleurCoque?: string;
  readonly couleurEcranHaut?: string;
  readonly couleurEcranBas?: string;
  readonly style?: React.CSSProperties;
};

const TelephoneVideoInner = ({
  videoUrl,
  heure = "12:12",
  date = "Vendredi 21 juin",
  imageVideo = 20,
  couleurCoque = "#121212",
  couleurEcranHaut = "#f3b27a",
  couleurEcranBas = "#4a2c3d",
  style,
}: TelephoneVideoProps) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  // Le téléphone surgit avec un petit rebond.
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 190 } });
  // Écran verrouillé d'abord, puis la vidéo ; si l'effet est raccourci, la vidéo arrive plus tôt.
  const bascule = Math.max(0, Math.min(imageVideo, durationInFrames - 1));

  return (
    <div style={{ width: 420, height: 860, ...style }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: 14,
          borderRadius: 72,
          backgroundColor: couleurCoque,
          boxShadow: "0px 24px 60px rgba(0, 0, 0, 0.35)",
          scale: String(0.85 + pop * 0.15),
          opacity: Math.min(1, pop * 2),
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 58,
            overflow: "hidden",
            background: `linear-gradient(180deg, ${couleurEcranHaut} 0%, ${couleurEcranBas} 100%)`,
            fontFamily: police,
            color: "#ffffff",
          }}
        >
          {/* Écran verrouillé : une date et une grande heure sur un fond dégradé. */}
          <div style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 500 }}>{date}</div>
            <div style={{ fontSize: 120, fontWeight: 600, lineHeight: 1, letterSpacing: -3 }}>{heure}</div>
          </div>
          {videoUrl ? (
            <Sequence from={bascule} layout="none" name="Vidéo dans l'écran">
              <Video
                name="Vidéo"
                src={videoUrl}
                objectFit="cover"
                muted
                style={{ position: "absolute", width: "100%", height: "100%" }}
              />
            </Sequence>
          ) : null}
          {/* L'encoche de l'appareil photo, toujours par-dessus. */}
          <div
            style={{
              position: "absolute",
              top: 18,
              left: "50%",
              width: 110,
              height: 32,
              marginLeft: -55,
              borderRadius: 16,
              backgroundColor: couleurCoque,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const TelephoneVideo = Interactive.create({
  Component: TelephoneVideoInner,
  schema: {
    videoUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo qui s'affiche dans l'écran",
    },
    heure: { type: "string", default: "12:12", description: "Heure de l'écran verrouillé" },
    date: { type: "string", default: "Vendredi 21 juin", description: "Date de l'écran verrouillé" },
    imageVideo: {
      type: "number",
      default: 20,
      min: 0,
      integer: true,
      description: "Image où la vidéo remplace l'écran verrouillé (0 : vidéo tout de suite)",
      hiddenFromList: true,
    },
    couleurCoque: { type: "color", default: "#121212", description: "Couleur du téléphone" },
    couleurEcranHaut: { type: "color", default: "#f3b27a", description: "Couleur du haut de l'écran verrouillé" },
    couleurEcranBas: { type: "color", default: "#4a2c3d", description: "Couleur du bas de l'écran verrouillé" },
  },
});
