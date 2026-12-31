import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { TwilightPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./twilight.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "tl-cover", film, still, hint: "Tap to light the evening" }),
  Page: TwilightPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#FFF6E2", accent: "#F0C983", y: [85, 160], room: 280 }),
};
export default design;
