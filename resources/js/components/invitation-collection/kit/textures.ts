export type TextureKind = "paper" | "silk" | "linen" | "stone" | "wood" | "velvet" | "water" | "parchment" | "plaster";

export interface TextureSpec {
  kind: TextureKind;
  /** Colours of the lighter and darker marks, as "r g b" from 0 to 1. */
  light: string;
  dark: string;
  /** Overall strength, 1 by default. */
  strength?: number;
  size: number;
}

export const texture = (kind: TextureKind, light: string, dark: string, strength = 1): TextureSpec => ({ kind, light, dark, strength, size: 280 });

/** Noise layers per material: frequency, detail, contrast, cut-off, and whether the marks are light. */
const LAYERS: Record<TextureKind, [string, number, number, number, boolean][]> = {
  paper: [["0.018 0.022", 4, 0.5, -0.2, false], ["0.7", 2, 0.24, -0.08, false]],
  silk: [["0.012 0.8", 2, 0.3, -0.12, true], ["0.8 0.012", 2, 0.5, -0.19, false]],
  linen: [["0.9 0.035", 2, 0.42, -0.16, false], ["0.035 0.9", 2, 0.42, -0.16, true]],
  stone: [["0.013 0.017", 4, 0.45, -0.19, true], ["0.022", 3, 0.6, -0.25, false], ["0.8", 2, 0.24, -0.09, true]],
  wood: [["0.09 0.004", 4, 0.8, -0.32, false], ["0.5 0.01", 2, 0.35, -0.14, true]],
  velvet: [["0.009 0.012", 3, 0.5, -0.2, false], ["0.65", 3, 0.3, -0.1, true]],
  water: [["0.006 0.05", 3, 0.5, -0.2, true], ["0.01 0.09", 2, 0.4, -0.17, false]],
  parchment: [["0.01 0.012", 5, 0.7, -0.29, false], ["0.3 0.015", 2, 0.3, -0.12, false], ["0.8", 1, 0.2, -0.08, false]],
  plaster: [["0.03", 5, 0.42, -0.17, true], ["0.05", 4, 0.42, -0.18, false]],
};

const cache = new Map<string, string>();

/** The texture as a seamless SVG tile (data URI); the browser paints it once and repeats it. */
export function textureImage({ kind, light, dark, strength = 1, size }: TextureSpec): string {
  const key = [kind, light, dark, strength].join("|");
  const known = cache.get(key);
  if (known) return known;
  const layers = LAYERS[kind].map(([frequency, octaves, contrast, cut, isLight], i) => {
    const [r, g, b] = (isLight ? light : dark).split(" ");
    return (
      `<filter id="f${i}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="${octaves}" seed="${i * 7 + 4}" stitchTiles="stitch"/>` +
      `<feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${contrast * strength} ${cut * strength}"/></filter><rect width="100%" height="100%" filter="url(#f${i})"/>`
    );
  });
  const uri = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${layers.join("")}</svg>`)}`;
  cache.set(key, uri);
  return uri;
}
