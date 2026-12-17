import { useEffect, useRef, useState } from "react";
import type { ElementDefinition } from "../../elements/registry";
import { withBase } from "../../lib/base";

export const RenderedPreview = ({
  definition,
  playing,
}: {
  definition: ElementDefinition;
  playing: boolean;
}) => {
  // preview.mp4 est copié dans public/previews/ par `npm run sync`.
  // Le fragment #t affiche l'image d'affiche tant que la vidéo ne joue pas.
  const videoUrl = withBase(`previews/${definition.slug}.mp4`);
  const posterTime = definition.posterFrame / definition.fps;
  const video = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [failed, setFailed] = useState(false);
  const shouldPlay = playing && !reducedMotion && !failed;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);

    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setFailed(false);
  }, [playing, videoUrl]);

  useEffect(() => {
    const element = video.current;

    if (!element) return;
    let canceled = false;
    element.play().catch(() => {
      if (!canceled) setFailed(true);
    });

    return () => {
      canceled = true;
      element.pause();
    };
  }, [shouldPlay, videoUrl]);

  return (
    <div className="pointer-events-none relative w-full" aria-hidden>
      <video
        src={`${videoUrl}#t=${posterTime}`}
        muted
        playsInline
        preload="metadata"
        width={definition.width}
        height={definition.height}
        className="w-full"
      />
      {shouldPlay ? (
        <video
          ref={video}
          src={videoUrl}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full"
        />
      ) : null}
    </div>
  );
};
