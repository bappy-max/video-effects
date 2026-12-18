import type React from "react";
import { loadFont as chargerRubik } from "@remotion/google-fonts/Rubik";
import { Img, Interactive, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerRubik("normal", {
  weights: ["800"],
  subsets: ["latin", "latin-ext"],
});

type MotDerriereSujetProps = {
  readonly photoUrl?: string;
  readonly mot?: string;
  readonly petitTexte?: string;
  readonly couleur?: string;
  readonly taillePolice?: number;
  readonly hauteurMot?: number;
  readonly echelle?: number;
  readonly imageMot?: number;
  readonly imagePetitTexte?: number;
};

const MotDerriereSujetInner = ({
  photoUrl,
  mot = "partir",
  petitTexte = "Elle va",
  couleur = "#8c0a2e",
  taillePolice = 300,
  hauteurMot = 0.42,
  echelle = 0.85,
  imageMot = 10,
  imagePetitTexte = 0,
}: MotDerriereSujetProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Les textes apparaissent d'un coup ; si l'effet est raccourci, au plus tard sur la dernière image.
  const derniere = Math.max(0, durationInFrames - 1);
  const motVisible = frame >= Math.min(imageMot, derniere);
  const petitVisible = frame >= Math.min(imagePetitTexte, derniere);

  // Le même bloc de texte est dessiné deux fois : le mot derrière la photo, le petit texte devant.
  const bloc = (calque: "derriere" | "devant"): React.ReactNode => (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${hauteurMot * 100}%`,
        translate: "0px -50%",
        display: "flex",
        justifyContent: "center",
        fontFamily: police,
        fontWeight: 800,
        color: couleur,
      }}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: taillePolice * 0.06,
            bottom: "92%",
            fontSize: taillePolice * 0.3,
            lineHeight: 1,
            whiteSpace: "nowrap",
            opacity: calque === "devant" && petitVisible ? 1 : 0,
          }}
        >
          {petitTexte}
        </div>
        <div
          style={{
            fontSize: taillePolice,
            lineHeight: 1,
            letterSpacing: taillePolice * -0.02,
            whiteSpace: "nowrap",
            opacity: calque === "derriere" && motVisible ? 1 : 0,
          }}
        >
          {mot}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {bloc("derriere")}
      {photoUrl ? (
        <Img
          name="Sujet détouré"
          src={photoUrl}
          style={{
            position: "absolute",
            left: `${(1 - echelle) * 50}%`,
            bottom: 0,
            width: `${echelle * 100}%`,
            height: `${echelle * 100}%`,
            objectFit: "contain",
            objectPosition: "50% 100%",
          }}
        />
      ) : null}
      {bloc("devant")}
    </div>
  );
};

export const MotDerriereSujet = Interactive.create({
  Component: MotDerriereSujetInner,
  layout: "absolute-fill",
  schema: {
    photoUrl: {
      type: "asset",
      assetType: "image",
      default: undefined,
      description: "Le sujet détouré (PNG transparent)",
    },
    mot: {
      type: "string",
      default: "partir",
      description: "Le gros mot qui passe derrière le sujet",
    },
    petitTexte: {
      type: "string",
      default: "Elle va",
      description: "Le petit texte posé devant, au-dessus du mot (vide : aucun)",
    },
    couleur: {
      type: "color",
      default: "#8c0a2e",
      description: "Couleur des textes",
    },
    taillePolice: {
      type: "number",
      default: 300,
      min: 60,
      description: "Taille du gros mot en pixels",
      hiddenFromList: true,
    },
    hauteurMot: {
      type: "number",
      default: 0.42,
      min: 0,
      max: 1,
      description: "Hauteur du mot dans l'image (0 : en haut ; 1 : en bas)",
      hiddenFromList: true,
    },
    echelle: {
      type: "number",
      default: 0.85,
      min: 0.1,
      max: 1,
      description: "Taille de la photo par rapport à l'écran, posée en bas",
      hiddenFromList: true,
    },
    imageMot: {
      type: "number",
      default: 10,
      min: 0,
      integer: true,
      description: "Image où le gros mot apparaît",
      hiddenFromList: true,
    },
    imagePetitTexte: {
      type: "number",
      default: 0,
      min: 0,
      integer: true,
      description: "Image où le petit texte apparaît",
      hiddenFromList: true,
    },
  },
});
