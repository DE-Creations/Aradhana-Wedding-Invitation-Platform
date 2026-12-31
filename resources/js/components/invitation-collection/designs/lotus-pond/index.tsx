import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { PondPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./pond.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "lp-cover", film, still, hint: "Tap to open the lotus" }),
  Page: PondPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#FFE9EC", accent: "#F4D48A", y: [85, 165], room: 270 }),
};
export default design;
