import { useMemo, type CSSProperties } from "react";

export type AmbienceShape = "petal" | "heart" | "blossom" | "star";

export interface AmbienceProps {
  /** Shapes are cycled. "star" twinkles in place, the others drift down. */
  shapes: AmbienceShape[];
  colors: string[];
}

const PATHS: Record<AmbienceShape, string> = {
  petal: "M12 1 C5 7 5 15 12 23 C19 15 19 7 12 1 Z",
  heart: "M12 21 C3 14 2 9 4 6 C6.5 2.5 11 4 12 7 C13 4 17.5 2.5 20 6 C22 9 21 14 12 21 Z",
  // Five rounded petals, like a temple flower.
  blossom: Array.from({ length: 5 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 5;
    const at = (turn: number, r: number) => `${(12 + Math.sin(a + turn) * r).toFixed(1)} ${(12 - Math.cos(a + turn) * r).toFixed(1)}`;
    return `M12 12 C${at(-0.75, 8)} ${at(-0.5, 12)} ${at(0.05, 11.5)} C${at(0.55, 11)} ${at(0.6, 6)} 12 12 Z`;
  }).join(" "),
  star: "M12 1 L13.8 10.2 L23 12 L13.8 13.8 L12 23 L10.2 13.8 L1 12 L10.2 10.2 Z",
};

/** Gentle full-screen decoration behind taps. Pure CSS animation; hidden for reduced motion. */
export function Ambience({ shapes, colors }: AmbienceProps) {
  const items = useMemo(() => {
    const count = window.innerWidth < 640 ? 12 : 20;
    return Array.from({ length: count }, (_, i) => {
      const shape = shapes[i % shapes.length];
      const duration = shape === "star" ? 3 + Math.random() * 4 : 11 + Math.random() * 9;
      return {
        shape,
        color: colors[i % colors.length],
        style: {
          left: `${((i + Math.random()) / count) * 100}%`,
          top: shape === "star" ? `${Math.random() * 100}%` : undefined,
          width: shape === "star" ? 6 + Math.random() * 7 : 10 + Math.random() * 9,
          animationDuration: `${duration}s`,
          // Negative delays spread the shapes over the screen from the start.
          animationDelay: `${-Math.random() * duration}s`,
          "--drift": `${Math.round(Math.random() * 90 - 45)}px`,
        } as CSSProperties,
      };
    });
  }, [shapes, colors]);

  return (
    <div className="col-ambience" aria-hidden="true">
      {items.map(({ shape, color, style }, i) => (
        <svg key={i} viewBox="0 0 24 24" className={shape === "star" ? "col-twinkle" : "col-drift"} style={style}>
          <path d={PATHS[shape]} fill={color} />
          {shape === "blossom" && <circle cx="12" cy="12" r="2.6" fill="#F2B63C" />}
        </svg>
      ))}
    </div>
  );
}
