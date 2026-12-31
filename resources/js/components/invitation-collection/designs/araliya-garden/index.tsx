import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { AraliyaPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene.webp";
import "./araliya.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "ag-cover", film, still, hint: "Tap to scatter the flowers" }),
  Page: AraliyaPage,
  Thumbnail: createThumbnail({ picture: scene, color: "#2F4A2C", accent: "#B87A0C", y: [425, 500], room: 270 }),
};
export default design;
