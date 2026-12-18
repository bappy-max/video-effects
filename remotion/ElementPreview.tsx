import { useAudioData } from "@remotion/media-utils";
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { elements } from "../elements/registry";
import { components } from "./components";

// Aperçu d'un effet de la catégorie Sons, qui ne dessine rien : une carte avec le nom du son,
// sa forme d'onde et une tête de lecture.
const CarteSon = ({ nom, src }: { nom: string; src: string }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const audio = useAudioData(src);
  const BARRES = 48;
  const echantillons = audio?.channelWaveforms[0] ?? null;
  const hauteurs = Array.from({ length: BARRES }, (_, i) => {
    if (!echantillons) return 0.06;
    const debut = Math.floor((i / BARRES) * echantillons.length);
    const fin = Math.floor(((i + 1) / BARRES) * echantillons.length);
    let pic = 0;
    for (let j = debut; j < fin; j += 16) pic = Math.max(pic, Math.abs(echantillons[j]));
    return Math.max(0.04, Math.min(1, pic * 1.3));
  });
  const progression = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  return (
    <div
      style={{
        width: 840,
        padding: "56px 60px 64px",
        borderRadius: 48,
        backgroundColor: "#ffffff",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#1f2328",
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 3, color: "#8a919c" }}>SON</div>
      <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 8 }}>{nom}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, height: 220, marginTop: 40 }}>
        {hauteurs.map((hauteur, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${hauteur * 100}%`,
              borderRadius: 8,
              backgroundColor: (i + 0.5) / BARRES <= progression ? "#1f2328" : "#d5d9df",
            }}
          />
        ))}
      </div>
    </div>
  );
};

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
      {definition.category === "Sons" ? (
        <>
          <CarteSon nom={definition.displayName} src={String((props as Record<string, unknown>).sonUrl ?? "")} />
          <Component {...props} />
        </>
      ) : dimensions ? (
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
