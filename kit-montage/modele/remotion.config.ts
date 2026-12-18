import { Config } from "@remotion/cli/config";

Config.setEntryPoint("src/index.ts");
Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setCrf(18);

// Navigateur imposé (facultatif) : NAVIGATEUR=/chemin/vers/chrome npm run rendu
if (process.env.NAVIGATEUR) {
  Config.setBrowserExecutable(process.env.NAVIGATEUR);
}
