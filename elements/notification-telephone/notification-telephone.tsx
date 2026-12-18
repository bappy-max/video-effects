import type React from "react";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "latin-ext"],
});

type NotificationTelephoneProps = {
  readonly application?: string;
  readonly titre?: string;
  readonly message?: string;
  readonly heure?: string;
  readonly lettreIcone?: string;
  readonly couleurIcone?: string;
  readonly theme?: "clair" | "sombre";
  readonly style?: React.CSSProperties;
};

const NotificationTelephoneInner = ({
  application = "Banque",
  titre = "Loyer reçu",
  message = "Virement de 850,00 € de Julie Martin",
  heure = "maintenant",
  lettreIcone = "€",
  couleurIcone = "#2f9e6e",
  theme = "clair",
  style,
}: NotificationTelephoneProps) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Descend d'en haut avec un léger rebond, puis remonte à la fin de l'effet.
  const arrivee = spring({ frame, fps, config: { damping: 14, mass: 0.8 } });
  const depart = spring({
    frame: frame - Math.max(0, durationInFrames - 14),
    fps,
    config: { damping: 200 },
  });
  const position = interpolate(arrivee - depart, [0, 1], [-260, 0]);
  // Fondu léger en plus du glissement, pour que la bannière ne surgisse pas d'un bloc
  // quand elle n'est pas collée au bord haut de l'écran.
  const opacite = interpolate(arrivee - depart, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sombre = theme === "sombre";
  const fond = sombre ? "rgba(38, 38, 42, 0.94)" : "rgba(250, 250, 250, 0.96)";
  const texte = sombre ? "#f5f5f5" : "#1c1c1e";
  const discret = sombre ? "rgba(245, 245, 245, 0.6)" : "rgba(28, 28, 30, 0.55)";

  return (
    <div
      style={{
        width: 960,
        height: 220,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          gap: 30,
          padding: "0 36px",
          borderRadius: 48,
          backgroundColor: fond,
          boxShadow: "0px 18px 50px rgba(0, 0, 0, 0.22)",
          fontFamily: police,
          translate: `0px ${position}px`,
          opacity: opacite,
        }}
      >
        <div
          style={{
            width: 110,
            height: 110,
            flexShrink: 0,
            borderRadius: 28,
            backgroundColor: couleurIcone,
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 62,
            fontWeight: 700,
          }}
        >
          {lettreIcone}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: discret,
              fontSize: 30,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            <span>{application}</span>
            <span style={{ textTransform: "none", letterSpacing: 0 }}>{heure}</span>
          </div>
          <div
            style={{
              color: texte,
              fontSize: 44,
              fontWeight: 700,
              marginTop: 6,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {titre}
          </div>
          <div
            style={{
              color: texte,
              fontSize: 38,
              fontWeight: 500,
              marginTop: 2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {message}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotificationTelephone = Interactive.create({
  Component: NotificationTelephoneInner,
  schema: {
    application: {
      type: "string",
      default: "Banque",
      description: "Nom de l'application, en petit au-dessus",
    },
    titre: {
      type: "string",
      default: "Loyer reçu",
      description: "Titre de la notification",
    },
    message: {
      type: "string",
      default: "Virement de 850,00 € de Julie Martin",
      description: "Texte de la notification (une ligne)",
    },
    heure: {
      type: "string",
      default: "maintenant",
      description: "Heure affichée à droite",
    },
    lettreIcone: {
      type: "string",
      default: "€",
      description: "Lettre ou symbole dans l'icône",
    },
    couleurIcone: {
      type: "color",
      default: "#2f9e6e",
      description: "Couleur de l'icône",
    },
    theme: {
      type: "enum",
      variants: { clair: {}, sombre: {} },
      default: "clair",
      description: "Notification claire ou sombre",
    },
  },
});
