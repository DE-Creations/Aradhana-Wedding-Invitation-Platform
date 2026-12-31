import { visualLength } from "@/lib/scripts";
import { createFilmOpening } from "../../film/createFilmOpening";
import type { CustomPageDesign } from "../../types";
import { PalmLeafPage } from "./Page";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";
import "./leaf.css";

/** Picker picture: the closed palm-leaf book with the couple's names on a leaf across it. */
const Thumbnail: CustomPageDesign["Thumbnail"] = ({ brideName, groomName, fontFamily }) => {
  const names = `${brideName} & ${groomName}`;
  return (
    <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <image href={still} width="360" height="637" preserveAspectRatio="xMidYMid slice" />
      <rect x="40" y="470" width="280" height="76" rx="8" fill="#F5E6C4" stroke="#A5301C" strokeWidth="2" />
      <text x="180" y="518" textAnchor="middle" fill="#5B1D10" style={{ fontFamily }} fontSize={Math.min(32, 440 / Math.max(visualLength(names), 1))}>{names}</text>
    </svg>
  );
};

const design: CustomPageDesign = {
  Opening: createFilmOpening({ className: "pl-cover", film, still, hint: "Tap to untie the letter" }),
  Page: PalmLeafPage,
  Thumbnail,
};
export default design;
