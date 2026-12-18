import type React from "react";
import { loadFont as chargerGreatVibes } from "@remotion/google-fonts/GreatVibes";
import { loadFont as chargerRubik } from "@remotion/google-fonts/Rubik";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";

// Polices : une grasse arrondie pour le mot fort, une manuscrite pour l'annotation.
const { fontFamily: policeGrasse } = chargerRubik("normal", {
  weights: ["700"],
  subsets: ["latin", "latin-ext"],
});
const { fontFamily: policeManuscrite } = chargerGreatVibes("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});

type MotFortAnnotationProps = {
  readonly motFort?: string;
  readonly annotation?: string;
  readonly imageMotFort?: number;
  readonly imageAnnotation?: number;
  readonly position?: "droite" | "centre" | "gauche";
  readonly couleur?: string;
  readonly couleurAnnotation?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const MotFortAnnotationInner = ({
  motFort = "272",
  annotation = "jours",
  imageMotFort = 0,
  imageAnnotation = 11,
  position = "droite",
  couleur = "#f8f181",
  couleurAnnotation = "#f8f181",
  taillePolice = 260,
  style,
}: MotFortAnnotationProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Apparitions sèches, sans fondu, comme sur un montage calé sur la voix.
  // Bornées à la dernière image pour que tout reste visible si l'on raccourcit l'effet.
  const derniere = Math.max(0, durationInFrames - 1);
  const fortVisible = frame >= Math.min(imageMotFort, derniere);
  const annotationVisible = frame >= Math.min(imageAnnotation, derniere);

  // L'annotation déborde un peu sous le mot fort et penche légèrement.
  const placement: React.CSSProperties =
    position === "centre"
      ? { left: "50%", translate: "-50% 0px" }
      : position === "gauche"
        ? { left: taillePolice * -0.12 }
        : { right: taillePolice * -0.14 };

  return (
    <div
      style={{
        width: 900,
        height: 420,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <div style={{ position: "relative", paddingBottom: taillePolice * 0.4 }}>
        <div
          style={{
            color: couleur,
            fontFamily: policeGrasse,
            fontWeight: 700,
            fontSize: taillePolice,
            lineHeight: 1,
            letterSpacing: taillePolice * -0.02,
            whiteSpace: "nowrap",
            opacity: fortVisible ? 1 : 0,
          }}
        >
          {motFort}
        </div>
        <div
          style={{
            position: "absolute",
            top: taillePolice * 0.6,
            color: couleurAnnotation,
            fontFamily: policeManuscrite,
            fontSize: taillePolice * 0.72,
            lineHeight: 1.2,
            whiteSpace: "nowrap",
            rotate: "-6deg",
            opacity: annotationVisible ? 1 : 0,
            ...placement,
          }}
        >
          {annotation}
        </div>
      </div>
    </div>
  );
};

export const MotFortAnnotation = Interactive.create({
  Component: MotFortAnnotationInner,
  schema: {
    motFort: {
      type: "string",
      default: "272",
      description: "Le mot ou le chiffre mis en avant",
    },
    annotation: {
      type: "string",
      default: "jours",
      description: "Le petit mot manuscrit sous le mot fort",
    },
    imageMotFort: {
      type: "number",
      default: 0,
      min: 0,
      integer: true,
      description: "Image où apparaît le mot fort",
      hiddenFromList: true,
    },
    imageAnnotation: {
      type: "number",
      default: 11,
      min: 0,
      integer: true,
      description: "Image où apparaît l'annotation",
      hiddenFromList: true,
    },
    position: {
      type: "enum",
      variants: { droite: {}, centre: {}, gauche: {} },
      default: "droite",
      description: "Place de l'annotation sous le mot fort",
    },
    couleur: {
      type: "color",
      default: "#f8f181",
      description: "Couleur du mot fort",
    },
    couleurAnnotation: {
      type: "color",
      default: "#f8f181",
      description: "Couleur de l'annotation",
    },
    taillePolice: {
      type: "number",
      default: 260,
      min: 40,
      description: "Taille du mot fort en pixels",
      hiddenFromList: true,
    },
  },
});
