import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { PotPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./pot.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "pp-cover", film, still, hint: "Tap to make it bloom" }),
  Page: PotPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#5A2416", accent: "#C2502F", y: [68, 142], room: 280 }),
};
export default design;
