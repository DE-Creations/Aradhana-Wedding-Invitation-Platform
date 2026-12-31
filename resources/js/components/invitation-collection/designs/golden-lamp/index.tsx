import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { LampPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./lamp.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "gl-cover", film, still, hint: "Tap to light the lamp" }),
  Page: LampPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#FFE3A0", accent: "#F2B645", y: [58, 124], room: 270 }),
};
export default design;
