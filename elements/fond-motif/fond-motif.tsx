import { Interactive, useCurrentFrame } from "remotion";

type FondMotifProps = {
  readonly motif?: "rayures" | "pois";
  readonly couleurFond?: string;
  readonly couleurMotif?: string;
  readonly espacement?: number;
  readonly taille?: number;
  readonly defilement?: number;
};

const FondMotifInner = ({
  motif = "rayures",
  couleurFond = "#fdfdfd",
  couleurMotif = "#dae3f0",
  espacement = 72,
  taille = 29,
  defilement = 0,
}: FondMotifProps) => {
  const frame = useCurrentFrame();
  const pas = Math.max(2, espacement);
  // Le motif se répète tous les `pas` pixels : le décalage revient à zéro, la boucle est parfaite.
  const decalage = (((frame * defilement) % pas) + pas) % pas;

  if (motif === "pois") {
    // Pois en quinconce : une grille, plus une seconde décalée d'un demi-pas.
    const rayon = Math.max(1, taille / 2);
    const pois = `radial-gradient(circle, ${couleurMotif} ${rayon - 0.5}px, transparent ${rayon + 0.5}px)`;
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: couleurFond,
          backgroundImage: `${pois}, ${pois}`,
          backgroundSize: `${pas}px ${pas}px`,
          backgroundPosition: `${decalage}px ${decalage}px, ${decalage + pas / 2}px ${decalage + pas / 2}px`,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: couleurFond,
        backgroundImage: `linear-gradient(90deg, ${couleurMotif} 0px, ${couleurMotif} ${taille}px, transparent ${taille}px)`,
        backgroundSize: `${pas}px 100%`,
        backgroundPosition: `${decalage}px 0px`,
      }}
    />
  );
};

export const FondMotif = Interactive.create({
  Component: FondMotifInner,
  layout: "absolute-fill",
  schema: {
    motif: {
      type: "enum",
      variants: { rayures: {}, pois: {} },
      default: "rayures",
      description: "Rayures verticales ou pois en quinconce",
    },
    couleurFond: {
      type: "color",
      default: "#fdfdfd",
      description: "Couleur du fond",
    },
    couleurMotif: {
      type: "color",
      default: "#dae3f0",
      description: "Couleur des rayures ou des pois",
    },
    espacement: {
      type: "number",
      default: 72,
      min: 2,
      description: "Pas du motif en pixels",
      hiddenFromList: true,
    },
    taille: {
      type: "number",
      default: 29,
      min: 1,
      description: "Largeur d'une rayure ou diamètre d'un pois, en pixels",
      hiddenFromList: true,
    },
    defilement: {
      type: "number",
      default: 0,
      description: "Défilement en pixels par image (0 : immobile)",
      hiddenFromList: true,
    },
  },
});
