import { Composition } from "remotion";
import { Montage } from "./Montage";
import { FPS, dureeMontage } from "./plan";

export const RemotionRoot = () => {
  return (
    <Composition
      id="Montage"
      component={Montage}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={dureeMontage}
    />
  );
};
