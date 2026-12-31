import { visualLength } from "@/lib/scripts";
import { createFilmOpening } from "../../film/createFilmOpening";
import type { CustomPageDesign } from "../../types";
import { DrumPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import scene from "./art/scene-small.webp";
import "./drum.css";

/** Picker picture: the dancers and the great drum, with the names on its face. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const size = Math.min(34, 215 / Math.max(visualLength(brideName), visualLength(groomName), 1));
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={scene} width="360" height="637" />
      <g textAnchor="middle" fill="#8E1E08" style={{ fontFamily }}>
        <text x="179" y="306" fontSize={size}>{brideName}</text>
        <text x="179" y="334" fontSize="20" fill="#C2350F">&amp;</text>
        <text x="179" y="368" fontSize={size}>{groomName}</text>
      </g>
    </svg>
  );
};

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "wd-cover", film, still, hint: "Tap the drum to open" }),
  Page: DrumPage,
  Thumbnail,
};
export default design;
