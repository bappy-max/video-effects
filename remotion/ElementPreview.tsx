import { Sequence, staticFile } from "remotion";
import { elements } from "../elements/registry";
import { components } from "./components";

// `baseMedias` : adresse du dossier des médias d'exemple sur le site ; dans le Studio et au rendu,
// ils viennent de public/medias/ (copiés par npm run sync).
export const ElementPreview = ({
  slug,
  baseMedias,
}: {
  slug: string;
  baseMedias?: string;
}) => {
  const definition = elements.find((element) => element.slug === slug);
  const Component = components[slug];

  if (!definition || !Component) {
    throw new Error(`Unknown Element: ${slug}`);
  }

  const dimensions = definition.dimensions;
  const props = {
    ...(definition.initialProps ?? {}),
    ...Object.fromEntries(
      Object.entries(definition.medias).map(([reglage, fichier]) => [
        reglage,
        baseMedias === undefined
          ? staticFile(`medias/${fichier}`)
          : `${baseMedias}${fichier}`,
      ]),
    ),
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: definition.previewBackground,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {dimensions ? (
        <Sequence
          layout="none"
          width={dimensions.width}
          height={dimensions.height}
          durationInFrames={definition.durationInFrames}
        >
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: dimensions.width,
              height: dimensions.height,
            }}
          >
            <Component {...props} />
          </div>
        </Sequence>
      ) : (
        <Component {...props} />
      )}
    </div>
  );
};
