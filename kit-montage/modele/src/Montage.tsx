import type { Caption } from "@remotion/captions";
import { Video } from "@remotion/media";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { FPS, imagesDuPlan, plans } from "./plan";
import donneesSousTitres from "./sous-titres.json";

// Les mots dits, calés sur le temps du montage (fichier écrit par `npm run sous-titres`).
export const sousTitres = donneesSousTitres as Caption[];

export const Montage = () => {
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "black" }} />
      <Series>
        {plans.map((plan, index) => (
          <Series.Sequence
            key={index}
            name={`Plan ${index + 1}`}
            durationInFrames={imagesDuPlan(plan)}
          >
            <AbsoluteFill style={{ scale: String(plan.zoom ?? 1), transformOrigin: "50% 35%" }}>
              <Video
                name="Rush"
                src={staticFile(`rushes/${plan.rush}.mp4`)}
                trimBefore={Math.round(plan.debut * FPS)}
                objectFit="cover"
                style={{ width: "100%", height: "100%" }}
              />
            </AbsoluteFill>
          </Series.Sequence>
        ))}
      </Series>
      {/* Sous-titres, effets et bruitages : `npx remotion elements use` les ajoute ci-dessous. */}
    </>
  );
};
