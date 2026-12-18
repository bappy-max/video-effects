import type React from "react";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import {
  Interactive,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "latin-ext"],
});

type PileDocumentsProps = {
  readonly titres?: string;
  readonly imagesParDocument?: number;
  readonly couleurEtiquette?: string;
  readonly etiquette?: string;
  readonly inclinaison?: number;
  readonly graine?: string;
  readonly style?: React.CSSProperties;
};

const LARGEUR = 900;
const HAUTEUR = 1200;
const CARTE_L = 560;
const CARTE_H = 760;

// Un document générique : un titre, une étiquette de couleur, des lignes grises.
const Document = ({
  titre,
  etiquette,
  couleurEtiquette,
  graine,
}: {
  titre: string;
  etiquette: string;
  couleurEtiquette: string;
  graine: string;
}) => (
  <div
    style={{
      width: CARTE_L,
      height: CARTE_H,
      boxSizing: "border-box",
      padding: 44,
      borderRadius: 22,
      backgroundColor: "#ffffff",
      boxShadow: "0px 14px 40px rgba(0, 0, 0, 0.28)",
      fontFamily: police,
      color: "#1f1f1f",
    }}
  >
    <div
      style={{
        display: "inline-block",
        padding: "6px 16px",
        borderRadius: 999,
        backgroundColor: couleurEtiquette,
        color: "#ffffff",
        fontSize: 24,
        fontWeight: 700,
      }}
    >
      {etiquette}
    </div>
    <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.1, marginTop: 22 }}>{titre}</div>
    {Array.from({ length: 9 }, (_, i) => (
      <div
        key={i}
        style={{
          height: 18,
          borderRadius: 9,
          marginTop: i % 3 === 0 ? 42 : 18,
          width: `${55 + random(`${graine}-ligne-${i}`) * 40}%`,
          backgroundColor: i % 3 === 0 ? "#c9ced6" : "#e4e7ec",
        }}
      />
    ))}
  </div>
);

const PileDocumentsInner = ({
  titres = "Quittance de loyer | Avis d'échéance | Relance | Facture d'eau | Quittance de loyer | Révision du loyer",
  imagesParDocument = 5,
  couleurEtiquette = "#2f9e6e",
  etiquette = "Mai 2025",
  inclinaison = 14,
  graine = "pile",
  style,
}: PileDocumentsProps) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const liste = titres
    .split("|")
    .map((titre) => titre.trim())
    .filter((titre) => titre.length > 0);
  // Si l'effet est raccourci, les documents arrivent plus vite.
  const pas = Math.max(1, Math.min(imagesParDocument, Math.floor((durationInFrames - 8) / Math.max(1, liste.length))));

  return (
    <div style={{ width: LARGEUR, height: HAUTEUR, position: "relative", ...style }}>
      {liste.map((titre, index) => {
        const debut = index * pas;
        if (frame < debut) {
          return null;
        }
        // Chaque document arrive d'un côté, tour à tour, et se pose en biais sur la pile.
        const arrivee = spring({ frame: frame - debut, fps, config: { damping: 16, stiffness: 160 } });
        const cote = index % 2 === 0 ? -1 : 1;
        const finX = (random(`${graine}-x-${index}`) * 2 - 1) * 140;
        const finY = (random(`${graine}-y-${index}`) * 2 - 1) * 160;
        const finAngle = (random(`${graine}-a-${index}`) * 2 - 1) * inclinaison;
        const x = interpolate(arrivee, [0, 1], [cote * 900, finX]);
        const y = interpolate(arrivee, [0, 1], [700, finY]);
        const angle = interpolate(arrivee, [0, 1], [cote * 35, finAngle]);
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: (LARGEUR - CARTE_L) / 2,
              top: (HAUTEUR - CARTE_H) / 2,
              translate: `${x}px ${y}px`,
              rotate: `${angle}deg`,
            }}
          >
            <Document titre={titre} etiquette={etiquette} couleurEtiquette={couleurEtiquette} graine={`${graine}-${index}`} />
          </div>
        );
      })}
    </div>
  );
};

export const PileDocuments = Interactive.create({
  Component: PileDocumentsInner,
  schema: {
    titres: {
      type: "string",
      default: "Quittance de loyer | Avis d'échéance | Relance | Facture d'eau | Quittance de loyer | Révision du loyer",
      description: "Titres des documents, séparés par « | » (un document par titre)",
    },
    imagesParDocument: {
      type: "number",
      default: 5,
      min: 1,
      integer: true,
      description: "Images entre l'arrivée de deux documents",
      hiddenFromList: true,
    },
    couleurEtiquette: { type: "color", default: "#2f9e6e", description: "Couleur de l'étiquette en haut des documents" },
    etiquette: { type: "string", default: "Mai 2025", description: "Texte de l'étiquette (vide : aucune)" },
    inclinaison: {
      type: "number",
      default: 14,
      min: 0,
      description: "Inclinaison maximale des documents en degrés",
      hiddenFromList: true,
    },
    graine: { type: "string", default: "pile", description: "Changer ce mot change la place des documents" },
  },
});
