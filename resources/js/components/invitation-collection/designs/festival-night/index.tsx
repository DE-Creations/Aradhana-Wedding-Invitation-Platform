import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { NightPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./night.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "fn-cover", film, still, hint: "Tap to light the night" }),
  Page: NightPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#FFE9B8", accent: "#F1C868", y: [95, 175], room: 270 }),
};
export default design;
