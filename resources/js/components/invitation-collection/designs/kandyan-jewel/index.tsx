import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { JewelPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./jewel.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "kj-cover", film, still, hint: "Tap to open the jewel box" }),
  Page: JewelPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#7A1526", accent: "#A9741B", y: [500, 575], room: 260 }),
};
export default design;
