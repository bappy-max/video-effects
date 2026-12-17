import { Sequence } from "remotion";
import { elements } from "../elements/registry";
import { components } from "./components";

export const ElementPreview = ({ slug }: { slug: string }) => {
  const definition = elements.find((element) => element.slug === slug);
  const Component = components[slug];

  if (!definition || !Component) {
    throw new Error(`Unknown Element: ${slug}`);
  }

  const dimensions = definition.dimensions;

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
            <Component {...(definition.initialProps ?? {})} />
          </div>
        </Sequence>
      ) : (
        <Component {...(definition.initialProps ?? {})} />
      )}
    </div>
  );
};
