import type React from "react";
import { Interactive, random, useCurrentFrame } from "remotion";

// Les quatre traits, en éventail autour du coin bas-droit de la boîte :
// angle (0° = vers la droite, 270° = vers le haut), longueur relative, largeur du bout.
const TRAITS = [
  { angle: 182, longueur: 0.42, largeur: 16 },
  { angle: 208, longueur: 1, largeur: 34 },
  { angle: 236, longueur: 0.55, largeur: 20 },
  { angle: 262, longueur: 0.75, largeur: 16 },
];

const TAILLE_DE_BASE = 260;
const ECART_AU_CENTRE = 34;
const LONGUEUR_MAX = 150;

type TraitsAccentProps = {
  readonly couleur?: string;
  readonly rotation?: number;
  readonly tremblement?: boolean;
  readonly imagesParPose?: number;
  readonly style?: React.CSSProperties;
};

const TraitsAccentInner = ({
  couleur = "#ffffff",
  rotation = 0,
  tremblement = true,
  imagesParPose = 3,
  style,
}: TraitsAccentProps) => {
  const frame = useCurrentFrame();

  // La boîte peut être agrandie dans le Studio : les traits suivent.
  const largeur =
    typeof style?.width === "number" ? style.width : TAILLE_DE_BASE;
  const hauteur =
    typeof style?.height === "number" ? style.height : TAILLE_DE_BASE;
  const echelle = Math.min(largeur, hauteur) / TAILLE_DE_BASE;
  const centreX = largeur - 45 * echelle;
  const centreY = hauteur - 45 * echelle;

  // Trois poses qui reviennent en boucle : le dessin « tremble » comme un dessin animé.
  const pose = tremblement
    ? Math.floor(frame / Math.max(1, imagesParPose)) % 3
    : 0;
  const ecart = (graine: string, amplitude: number) =>
    tremblement ? (random(`${graine}-${pose}`) * 2 - 1) * amplitude : 0;

  return (
    <div
      style={{
        width: TAILLE_DE_BASE,
        height: TAILLE_DE_BASE,
        rotate: `${rotation}deg`,
        ...style,
      }}
    >
      <svg width={largeur} height={hauteur} style={{ overflow: "visible" }}>
        {TRAITS.map((trait, index) => {
          const angle =
            ((trait.angle + ecart(`angle-${index}`, 3)) * Math.PI) / 180;
          const longueur =
            trait.longueur * LONGUEUR_MAX * (1 + ecart(`long-${index}`, 0.07));
          const directionX = Math.cos(angle);
          const directionY = Math.sin(angle);
          const debut = ECART_AU_CENTRE + ecart(`debut-${index}`, 3);
          // Pointe vers le centre, bout large vers l'extérieur.
          const pointeX = centreX + directionX * debut * echelle;
          const pointeY = centreY + directionY * debut * echelle;
          const boutX = centreX + directionX * (debut + longueur) * echelle;
          const boutY = centreY + directionY * (debut + longueur) * echelle;
          const demiLargeur = (trait.largeur / 2) * echelle;
          const points = [
            [pointeX, pointeY],
            [
              boutX - directionY * demiLargeur,
              boutY + directionX * demiLargeur,
            ],
            [
              boutX + directionY * demiLargeur,
              boutY - directionX * demiLargeur,
            ],
          ]
            .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
            .join(" ");

          return (
            <polygon
              key={index}
              points={points}
              fill={couleur}
              stroke={couleur}
              strokeWidth={3 * echelle}
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
};

export const TraitsAccent = Interactive.create({
  Component: TraitsAccentInner,
  schema: {
    couleur: {
      type: "color",
      default: "#ffffff",
      description: "Couleur des traits",
    },
    rotation: {
      type: "number",
      default: 0,
      description:
        "Rotation en degrés (0 : les traits visent le coin bas-droit)",
      hiddenFromList: false,
    },
    tremblement: {
      type: "boolean",
      default: true,
      description: "Les traits tremblent légèrement, comme dessinés à la main",
    },
    imagesParPose: {
      type: "number",
      default: 3,
      min: 1,
      integer: true,
      description: "Images entre deux poses du tremblement",
      hiddenFromList: true,
    },
  },
});
