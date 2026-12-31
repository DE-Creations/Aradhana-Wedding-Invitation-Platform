import { visualLength } from "@/lib/scripts";
import { createFilmOpening } from "../../film/createFilmOpening";
import type { CustomPageDesign } from "../../types";
import { EwerPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import "./ewer.css";

/** Picker picture: the golden ewer on its lotus, with the names on the still water. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const size = Math.min(36, 380 / Math.max(visualLength(brideName), visualLength(groomName), 1));
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={still} width="360" height="637" preserveAspectRatio="xMidYMid slice" />
      <defs>
        <linearGradient id="ge-thumb-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F6F2" stopOpacity="0" />
          <stop offset="0.4" stopColor="#F4F6F2" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <rect y="385" width="360" height="252" fill="url(#ge-thumb-mist)" />
      <g textAnchor="middle" fill="#1D4A40" style={{ fontFamily }}>
        <text x="180" y="500" fontSize={size}>{brideName}</text>
        <text x="180" y="530" fontSize="20" fill="#8A6315">&amp;</text>
        <text x="180" y="570" fontSize={size}>{groomName}</text>
      </g>
    </svg>
  );
};

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "ge-cover", film, still, hint: "Tap to pour the blessing" }),
  Page: EwerPage,
  Thumbnail,
};
export default design;
