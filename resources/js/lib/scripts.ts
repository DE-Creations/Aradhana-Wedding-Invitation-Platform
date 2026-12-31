import type { CSSProperties } from "react";

const ZWJ = "\u200D";
const SINHALA_OR_TAMIL = /[\u0B80-\u0BFF\u0D80-\u0DFF]/;
const TAMIL = /[\u0B80-\u0BFF]/;

/** Splits text into the letters a reader sees, keeping Sinhala and Tamil vowel signs and joined letters whole. */
export function letters(text: string): string[] {
  if (typeof Intl === "undefined" || !("Segmenter" in Intl)) return Array.from(text);
  const result: string[] = [];
  for (const { segment } of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)) {
    // A joiner ties this letter to the previous one, as in ශ්‍රී.
    if (result.at(-1)?.endsWith(ZWJ)) result[result.length - 1] += segment;
    else result.push(segment);
  }
  return result;
}

/** First letter of a name for monograms and seals. */
export const initialOf = (name: string | null | undefined, fallback = "") =>
  (letters((name ?? "").trim())[0] ?? fallback).toUpperCase();

export const hasSinhalaOrTamil = (text?: string | null) => SINHALA_OR_TAMIL.test(text ?? "");

/** Rough width of a name in Latin letters; Sinhala and Tamil letters are wider. */
export const visualLength = (text: string) => letters(text).length * (TAMIL.test(text) ? 2 : hasSinhalaOrTamil(text) ? 1.6 : 1);

/** Font size that keeps a two-letter monogram inside its seal, whatever the script. */
export const monogramSize = (base: number, ...names: (string | null | undefined)[]) =>
  names.some(hasSinhalaOrTamil) ? base * 0.68 : base;

/** Longest word, in Latin letters, that fits one phone line at full hero size. */
const FULL_SIZE_LETTERS = 12;

/**
 * Hero names: `--name-scale` shrinks the type just enough to keep the longest word
 * whole, and Sinhala and Tamil get taller lines for their vowel signs.
 */
export const heroNameStyle = (...names: (string | null | undefined)[]): CSSProperties => {
  const text = names.filter(Boolean).join(" ");
  const longest = Math.max(1, ...text.split(/\s+/).map(visualLength));
  return {
    "--name-scale": Math.max(0.5, Math.min(1, FULL_SIZE_LETTERS / longest)).toFixed(3),
    ...(hasSinhalaOrTamil(text) && { lineHeight: 1.35 }),
  } as CSSProperties;
};
