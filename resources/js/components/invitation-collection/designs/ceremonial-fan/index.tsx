import { visualLength } from "@/lib/scripts";
import type { CustomPageDesign } from "../../types";
import { SesathOpening } from "./Opening";
import { SesathPage } from "./Page";
import scene from "./art/scene-small.webp";
import "./fan.css";

/** Picker picture: the couple beneath the sesath, with their names on the sunset sky. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const size = Math.min(40, 400 / Math.max(visualLength(brideName), visualLength(groomName), 1));
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={scene} width="360" height="637" />
      <g textAnchor="middle" fill="#4A0D10" style={{ fontFamily }}>
        <text x="180" y="66" fontSize={size}>{brideName}</text>
        <text x="180" y="94" fontSize="20" fill="#8C1D1F">&amp;</text>
        <text x="180" y="132" fontSize={size}>{groomName}</text>
      </g>
    </svg>
  );
};

const design: CustomPageDesign = { Opening: SesathOpening, Page: SesathPage, Thumbnail };
export default design;
