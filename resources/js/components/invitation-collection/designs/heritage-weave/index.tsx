import { createFilmOpening } from "../../film/createFilmOpening";
import { createThumbnail } from "../../film/createThumbnail";
import type { CustomPageDesign } from "../../types";
import { WeavePage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import "./weave.css";

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "hw-cover", film, still, hint: "Tap to unweave the cloth" }),
  Page: WeavePage,
  Thumbnail: createThumbnail({ picture: still, color: "#3A1712", accent: "#A81F2A", y: [470, 540], room: 200 }),
};
export default design;
