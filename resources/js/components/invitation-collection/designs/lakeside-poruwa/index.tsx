import { visualLength } from "@/lib/scripts";
import type { CustomPageDesign } from "../../types";
import { SealOpening } from "./Opening";
import { LakesidePage } from "./Page";
import scene from "./art/scene-small.webp";
import "./lakeside.css";

/** Picker picture: the painted scene with the couple's names above it. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const size = Math.min(40, 400 / Math.max(visualLength(brideName), visualLength(groomName), 1));
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={scene} width="360" height="637" />
      <g textAnchor="middle" fill="#4A5636" style={{ fontFamily }}>
        <text x="180" y="86" fontSize={size}>{brideName}</text>
        <text x="180" y="116" fontSize="21" fill="#8F6118">&amp;</text>
        <text x="180" y="156" fontSize={size}>{groomName}</text>
      </g>
    </svg>
  );
};

const design: CustomPageDesign = { Opening: SealOpening, Page: LakesidePage, Thumbnail };
export default design;
