import { visualLength } from "@/lib/scripts";

export interface SceneProps {
  brideName: string;
  groomName: string;
  photo?: string | null;
  /** Heading font of the chosen typography. */
  fontFamily: string;
  /** Unique prefix for SVG ids. */
  uid: string;
}

/** Couple names stacked on three lines and shrunk when long, centred on x = 90. */
export function Names({ brideName, groomName, fontFamily, y, color, accent, size = 24 }: Pick<SceneProps, "brideName" | "groomName" | "fontFamily"> & { y: number; color: string; accent: string; size?: number }) {
  const longest = Math.max(visualLength(brideName), visualLength(groomName), 1);
  const fontSize = Math.min(size, 250 / longest);
  return (
    <g textAnchor="middle" style={{ fontFamily }} fontSize={fontSize} fill={color}>
      <text x="90" y={y}>{brideName}</text>
      <text x="90" y={y + size * 0.78} fontSize={size * 0.58} fill={accent}>&amp;</text>
      <text x="90" y={y + size * 1.68}>{groomName}</text>
    </g>
  );
}
