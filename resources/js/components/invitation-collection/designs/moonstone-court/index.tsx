import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { StonePage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./stone.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "mc-cover", film, still, hint: "Tap to walk to the door" }),
  Page: StonePage,
  Thumbnail: createThumbnail({ picture: scene, color: "#4A2612", accent: "#9A5A1C", y: [62, 134], room: 235 }),
};
export default design;
