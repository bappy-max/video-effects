import { useId } from "react";
import { Video } from "@remotion/media";
import { Interactive, random, useCurrentFrame, useVideoConfig } from "remotion";

type LookFilmAncienProps = {
  readonly videoUrl?: string;
  readonly teinte?: "noir-et-blanc" | "sepia" | "couleur";
  readonly grain?: number;
  readonly rayures?: number;
  readonly poussieres?: number;
  readonly coins?: number;
  readonly scintillement?: boolean;
  readonly tremblement?: boolean;
};

const FILTRES = {
  "noir-et-blanc": "grayscale(1) contrast(1.15)",
  sepia: "grayscale(1) sepia(0.65) contrast(1.1)",
  couleur: "saturate(0.6) sepia(0.2) contrast(1.05)",
};

const LookFilmAncienInner = ({
  videoUrl,
  teinte = "noir-et-blanc",
  grain = 0.35,
  rayures = 3,
  poussieres = 6,
  coins = 0.55,
  scintillement = true,
  tremblement = true,
}: LookFilmAncienProps) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const id = useId().replace(/:/g, "");

  // Tout est tiré au hasard à chaque image, mais toujours de la même façon pour une image donnée.
  const lumiere = scintillement ? 1 + (random(`lumiere-${frame}`) - 0.5) * 0.12 : 1;
  const saut = tremblement ? (random(`saut-${frame}`) - 0.5) * 6 : 0;
  const traits = Array.from({ length: Math.max(0, Math.round(rayures)) }, (_, i) => ({
    x: random(`rayure-x-${frame}-${i}`) * width,
    visible: random(`rayure-v-${frame}-${i}`) > 0.35,
    clair: random(`rayure-c-${frame}-${i}`) > 0.5,
    largeur: 1 + random(`rayure-l-${frame}-${i}`) * 2,
  }));
  const taches = Array.from({ length: Math.max(0, Math.round(poussieres)) }, (_, i) => ({
    x: random(`tache-x-${frame}-${i}`) * width,
    y: random(`tache-y-${frame}-${i}`) * height,
    rayon: 2 + random(`tache-r-${frame}-${i}`) * 6,
    visible: random(`tache-v-${frame}-${i}`) > 0.5,
    clair: random(`tache-c-${frame}-${i}`) > 0.6,
  }));

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {videoUrl ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            filter: `${FILTRES[teinte]} brightness(${lumiere})`,
            // Légèrement agrandie pour que le saut de l'image ne montre jamais de bord.
            scale: tremblement ? "1.02" : "1",
            translate: `0px ${saut}px`,
          }}
        >
          <Video
            name="Vidéo"
            src={videoUrl}
            objectFit="cover"
            muted
            loop
            style={{ position: "absolute", width: "100%", height: "100%" }}
          />
        </div>
      ) : null}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`grain-${id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 50} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <radialGradient id={`coins-${id}`} cx="50%" cy="50%" r="75%">
            <stop offset="50%" stopColor="#000000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000000" stopOpacity={coins} />
          </radialGradient>
        </defs>
        <rect
          width={width}
          height={height}
          filter={`url(#grain-${id})`}
          opacity={grain}
          style={{ mixBlendMode: "overlay" }}
        />
        {traits.map((trait, i) =>
          trait.visible ? (
            <rect
              key={`r${i}`}
              x={trait.x}
              y={0}
              width={trait.largeur}
              height={height}
              fill={trait.clair ? "#ffffff" : "#000000"}
              opacity={0.35}
            />
          ) : null,
        )}
        {taches.map((tache, i) =>
          tache.visible ? (
            <circle
              key={`t${i}`}
              cx={tache.x}
              cy={tache.y}
              r={tache.rayon}
              fill={tache.clair ? "#ffffff" : "#000000"}
              opacity={0.5}
            />
          ) : null,
        )}
        <rect width={width} height={height} fill={`url(#coins-${id})`} />
      </svg>
    </div>
  );
};

export const LookFilmAncien = Interactive.create({
  Component: LookFilmAncienInner,
  layout: "absolute-fill",
  schema: {
    videoUrl: {
      type: "asset",
      assetType: "video",
      default: undefined,
      description: "La vidéo à vieillir (vide : seulement le grain, les rayures et les coins, par-dessus le reste)",
    },
    teinte: {
      type: "enum",
      variants: { "noir-et-blanc": {}, sepia: {}, couleur: {} },
      default: "noir-et-blanc",
      description: "Noir et blanc, sépia, ou couleurs passées",
    },
    grain: {
      type: "number",
      default: 0.35,
      min: 0,
      max: 1,
      description: "Force du grain (0 : aucun)",
      hiddenFromList: true,
    },
    rayures: {
      type: "number",
      default: 3,
      min: 0,
      integer: true,
      description: "Nombre maximal de rayures verticales par image",
      hiddenFromList: true,
    },
    poussieres: {
      type: "number",
      default: 6,
      min: 0,
      integer: true,
      description: "Nombre maximal de poussières par image",
      hiddenFromList: true,
    },
    coins: {
      type: "number",
      default: 0.55,
      min: 0,
      max: 1,
      description: "Assombrissement des coins (0 : aucun)",
      hiddenFromList: true,
    },
    scintillement: {
      type: "boolean",
      default: true,
      description: "Faire varier légèrement la lumière à chaque image",
    },
    tremblement: {
      type: "boolean",
      default: true,
      description: "Faire sautiller l'image comme une pellicule mal tenue",
    },
  },
});
