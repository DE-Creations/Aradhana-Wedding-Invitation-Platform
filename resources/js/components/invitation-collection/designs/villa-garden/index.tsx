import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { VillaPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./villa.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "vg-cover", film, still, hint: "Tap to open the doors" }),
  Page: VillaPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#40301F", accent: "#6E7F4E", y: [70, 138], room: 190 }),
};
export default design;
