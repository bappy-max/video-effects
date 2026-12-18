import type React from "react";
import { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { loadFont as chargerInterTight } from "@remotion/google-fonts/InterTight";
import { Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: police } = chargerInterTight("normal", {
  weights: ["800"],
  subsets: ["latin", "latin-ext"],
});

// Transcription d'exemple (aperçu) : un mot toutes les 300 ms. Une espace précède chaque mot sauf le premier.
const EXEMPLE: Caption[] = "Trois choses à vérifier avant de signer un bail"
  .split(" ")
  .map((mot, index) => ({
    text: index === 0 ? mot : ` ${mot}`,
    startMs: 100 + index * 300,
    endMs: 100 + index * 300 + 280,
    timestampMs: null,
    confidence: null,
  }));

// Contour sombre fait d'ombres décalées : lisible sur n'importe quelle vidéo.
const contour = (taille: number) => {
  const e = Math.max(2, taille * 0.06);
  return [
    `${e}px 0 0 #000`,
    `-${e}px 0 0 #000`,
    `0 ${e}px 0 #000`,
    `0 -${e}px 0 #000`,
    `${e * 0.7}px ${e * 0.7}px 0 #000`,
    `-${e * 0.7}px ${e * 0.7}px 0 #000`,
    `${e * 0.7}px -${e * 0.7}px 0 #000`,
    `-${e * 0.7}px -${e * 0.7}px 0 #000`,
    `0 ${e * 2}px ${e * 3}px rgba(0, 0, 0, 0.45)`,
  ].join(", ");
};

type SousTitresMotSurligneProps = {
  readonly captions?: Caption[];
  readonly regroupement?: number;
  readonly couleur?: string;
  readonly couleurActive?: string;
  readonly majuscules?: boolean;
  readonly taillePolice?: number;
  readonly style?: React.CSSProperties;
};

const SousTitresMotSurligneInner = ({
  captions = EXEMPLE,
  regroupement = 900,
  couleur = "#ffffff",
  couleurActive = "#f8d77a",
  majuscules = true,
  taillePolice = 76,
  style,
}: SousTitresMotSurligneProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  // Pages de 2 à 4 mots : les mots prononcés dans l'intervalle `regroupement` s'affichent ensemble.
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: Math.max(0, regroupement) }),
    [captions, regroupement],
  );
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  // Pendant un blanc de la voix, la page ne reste pas plus de 0,6 s.
  const dernier = page?.tokens[page.tokens.length - 1];
  if (!page || !dernier || ms > dernier.toMs + 600) {
    return <div style={{ width: 1000, height: 320, ...style }} />;
  }

  // Petite entrée de chaque page : elle grandit de 92 % à 100 % en 3 images.
  const imagesDepuisPage = frame - (page.startMs / 1000) * fps;
  const echelle = interpolate(imagesDepuisPage, [0, 3], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 1000,
        height: 320,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        alignContent: "center",
        justifyContent: "center",
        columnGap: taillePolice * 0.28,
        textAlign: "center",
        ...style,
      }}
    >
      {page.tokens.map((jeton, index) => {
        // Le mot en train d'être prononcé (ou le dernier prononcé) prend la couleur active.
        const actif = ms >= jeton.fromMs && (index === page.tokens.length - 1 || ms < page.tokens[index + 1].fromMs);
        return (
          <span
            key={index}
            style={{
              color: actif ? couleurActive : couleur,
              fontFamily: police,
              fontWeight: 800,
              fontSize: taillePolice,
              lineHeight: 1.15,
              letterSpacing: taillePolice * -0.01,
              textTransform: majuscules ? "uppercase" : "none",
              whiteSpace: "nowrap",
              textShadow: contour(taillePolice),
              scale: String(echelle),
            }}
          >
            {jeton.text.trim()}
          </span>
        );
      })}
    </div>
  );
};

export const SousTitresMotSurligne = Interactive.create({
  Component: SousTitresMotSurligneInner,
  schema: {
    ...Interactive.captionsSchema,
    regroupement: {
      type: "number",
      default: 900,
      min: 0,
      max: 3000,
      step: 50,
      description: "Regroupement des mots en ms (0 : un mot à la fois)",
      hiddenFromList: true,
    },
    couleur: { type: "color", default: "#ffffff", description: "Couleur des mots" },
    couleurActive: { type: "color", default: "#f8d77a", description: "Couleur du mot prononcé" },
    majuscules: { type: "boolean", default: true, description: "Écrire en capitales" },
    taillePolice: {
      type: "number",
      default: 76,
      min: 30,
      description: "Taille du texte en pixels",
      hiddenFromList: true,
    },
  },
});
