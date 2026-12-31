import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { FrescoPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./fresco.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "fc-cover", film, still, hint: "Tap to part the clouds" }),
  Page: FrescoPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#5B2410", accent: "#A04A25", y: [470, 545], room: 270 }),
};
export default design;
