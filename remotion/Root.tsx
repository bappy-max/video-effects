// Fichier généré par `npm run sync` à partir des fiches effect.md. Ne pas modifier à la main.
import { Composition } from "remotion";
import { ElementPreview } from "./ElementPreview";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="compteur-anime"
        component={ElementPreview}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={90}
        defaultProps={{ slug: "compteur-anime" }}
      />
      <Composition
        id="titre-machine-a-ecrire"
        component={ElementPreview}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={90}
        defaultProps={{ slug: "titre-machine-a-ecrire" }}
      />
    </>
  );
};
