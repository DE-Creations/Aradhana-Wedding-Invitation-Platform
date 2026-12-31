import { visualLength } from "@/lib/scripts";
import type { CustomPageDesign } from "../../types";
import { DrapesOpening } from "./Opening";
import { RoyalPage } from "./Page";
import scene from "./art/scene-small.webp";
import "./royal.css";

/** Picker picture: the lamp-lit poruwa with the couple's names in gold above it. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const size = Math.min(42, 420 / Math.max(visualLength(brideName), visualLength(groomName), 1));
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={scene} width="360" height="637" />
      <g textAnchor="middle" fill="#F6D58C" style={{ fontFamily }}>
        <text x="180" y="82" fontSize={size}>{brideName}</text>
        <text x="180" y="113" fontSize="21" fill="#D9A648">&amp;</text>
        <text x="180" y="154" fontSize={size}>{groomName}</text>
      </g>
    </svg>
  );
};

const design: CustomPageDesign = { Opening: DrapesOpening, Page: RoyalPage, Thumbnail };
export default design;
