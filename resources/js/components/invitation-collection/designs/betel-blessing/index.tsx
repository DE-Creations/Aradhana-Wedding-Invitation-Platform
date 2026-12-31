import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { BetelPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./betel.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "bb-cover", film, still, hint: "Tap to receive the betel" }),
  Page: BetelPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#1E4F2B", accent: "#A87A1F", y: [455, 530], room: 260 }),
};
export default design;
