import type { ReactNode } from "react";
import { Art } from "./createDesign";
import type { Metal } from "./stage";

/** Soft light behind the photo; fades out before the next section. */
export const Wash = ({ color, y = 28 }: { color: string; y?: number }) => (
  <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% ${y}%, ${color}, transparent 58%)`, maskImage: "linear-gradient(black 70%, transparent)" }} />
);

/** Large medallion (radius 200) turning slowly behind the photo. */
export const Wheel = ({ metal, op = 0.2, children }: { metal: Metal; op?: number; children: ReactNode }) => (
  <Art metal={metal} viewBox="-201 -201 402 402" className="kit-idle kit-turn absolute left-1/2 top-[24svh] -ml-[max(65vw,16rem)] -mt-[max(65vw,16rem)] w-[max(130vw,32rem)] max-w-none" opacity={op}>
    {children}
  </Art>
);

/** Drawing (200 x 200, growing from its top-left corner) in opposite corners of the first screen. */
export const Corners = ({ metal, op = 1, all, size = "w-36 md:w-52", children }: { metal: Metal; op?: number; all?: boolean; size?: string; children: ReactNode }) => (
  <>
    {["left-0 top-0", "right-0 bottom-0 rotate-180", ...(all ? ["right-0 top-0 rotate-90", "left-0 bottom-0 -rotate-90"] : [])].map((place) => (
      <Art key={place} metal={metal} viewBox="0 0 200 200" className={`absolute ${size} ${place}`} overflow="visible" opacity={op}>{children}</Art>
    ))}
  </>
);

/** Drawing 400 wide across the top or the bottom of the first screen. */
export const Edge = ({ metal, h, at = "top", op = 1, children }: { metal: Metal; h: number; at?: "top" | "bottom"; op?: number; children: ReactNode }) => (
  <Art metal={metal} viewBox={`0 0 400 ${h}`} preserveAspectRatio={at === "top" ? "xMidYMin slice" : "xMidYMax slice"} className={`absolute inset-x-0 mx-auto w-full max-w-3xl ${at === "top" ? "top-0" : "bottom-0"}`} opacity={op} overflow="visible">
    {children}
  </Art>
);
