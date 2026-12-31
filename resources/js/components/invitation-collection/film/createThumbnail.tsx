import { visualLength } from "@/lib/scripts";
import type { CustomPageDesign } from "../types";

interface NamePlace {
  picture: string;
  color: string;
  accent: string;
  /** Middle of the first name and of the second, on a picture 637 high. */
  y: [number, number];
  /** Room for the longer name, on a picture 360 wide. */
  room?: number;
}

/** Picker picture: one of the design's paintings with the couple's names in its empty space. */
export const createThumbnail = ({ picture, color, accent, y, room = 250 }: NamePlace): CustomPageDesign["Thumbnail"] =>
  function FilmThumbnail({ brideName, groomName, fontFamily }) {
    const size = Math.min(40, (room * 1.65) / Math.max(visualLength(brideName), visualLength(groomName), 1));
    return (
      <svg viewBox="0 0 360 637" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
        <image href={picture} width="360" height="637" preserveAspectRatio="xMidYMid slice" />
        <g textAnchor="middle" fill={color} style={{ fontFamily }}>
          <text x="180" y={y[0]} fontSize={size}>{brideName}</text>
          <text x="180" y={(y[0] + y[1]) / 2 + 1} fontSize="21" fill={accent}>&amp;</text>
          <text x="180" y={y[1]} fontSize={size}>{groomName}</text>
        </g>
      </svg>
    );
  };
