import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type CompteurAnimeProps = {
  readonly debut?: number;
  readonly fin?: number;
  readonly decimales?: number;
  readonly prefixe?: string;
  readonly suffixe?: string;
  readonly dureeComptage?: number;
  readonly separateurMilliers?: boolean;
  readonly couleur?: string;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

// Écrit un nombre à la française : 12 500,50
const formaterNombre = (
  valeur: number,
  decimales: number,
  separateurMilliers: boolean,
) => {
  const [entier, decimal] = Math.abs(valeur).toFixed(decimales).split(".");
  const entierFormate = separateurMilliers
    ? entier.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")
    : entier;
  const signe = valeur < 0 ? "-" : "";

  return decimal === undefined
    ? `${signe}${entierFormate}`
    : `${signe}${entierFormate},${decimal}`;
};

const CompteurAnimeInner = ({
  debut = 0,
  fin = 1250,
  decimales = 0,
  prefixe = "",
  suffixe = " €",
  dureeComptage = 60,
  separateurMilliers = true,
  couleur = "#1f1f1f",
  taillePolice = 180,
  style,
}: CompteurAnimeProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Le comptage ne dépasse jamais la durée de l'effet, même raccourci.
  const finComptage = Math.max(
    1,
    Math.min(dureeComptage, durationInFrames - 1),
  );
  const valeur = interpolate(frame, [0, finComptage], [debut, fin], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entree = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sortie = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        width: 900,
        height: 260,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        style={{
          color: couleur,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: taillePolice,
          fontWeight: 800,
          letterSpacing: -4,
          lineHeight: 1,
          whiteSpace: "nowrap",
          fontVariantNumeric: "tabular-nums",
          opacity: Math.min(entree, sortie),
          translate: `0px ${interpolate(entree, [0, 1], [30, 0])}px`,
        }}
      >
        {prefixe}
        {formaterNombre(valeur, decimales, separateurMilliers)}
        {suffixe}
      </div>
    </div>
  );
};

export const CompteurAnime = Interactive.create({
  Component: CompteurAnimeInner,
  schema: {
    debut: {
      type: "number",
      default: 0,
      description: "Valeur de départ",
      hiddenFromList: false,
    },
    fin: {
      type: "number",
      default: 1250,
      description: "Valeur finale",
      hiddenFromList: false,
    },
    decimales: {
      type: "number",
      default: 0,
      min: 0,
      max: 4,
      integer: true,
      description: "Nombre de décimales",
      hiddenFromList: true,
    },
    prefixe: { type: "string", default: "", description: "Texte avant" },
    suffixe: { type: "string", default: " €", description: "Texte après" },
    dureeComptage: {
      type: "number",
      default: 60,
      min: 1,
      integer: true,
      description: "Durée du comptage (images)",
      hiddenFromList: true,
    },
    separateurMilliers: {
      type: "boolean",
      default: true,
      description: "Espace entre les milliers",
    },
    couleur: { type: "color", default: "#1f1f1f", description: "Couleur" },
    taillePolice: {
      type: "number",
      default: 180,
      min: 20,
      description: "Taille du texte",
      hiddenFromList: true,
    },
  },
});
