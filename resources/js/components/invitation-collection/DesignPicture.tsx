import { lazy, Suspense, useEffect, useRef, useState, type ComponentType, type LazyExoticComponent } from "react";
import type { RichDesign } from "./kit";

type PictureProps = { brideName: string; groomName: string; fontFamily: string };

const modules = import.meta.glob<{ default: RichDesign }>("./designs/*/index.tsx");
const PICTURES: Record<string, LazyExoticComponent<ComponentType<PictureProps>>> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.split("/")[2], lazy(async () => ({ default: (await load()).default.Thumbnail }))]),
);

export const hasDesignPicture = (key: string) => key in PICTURES;

/** Cover of a design for the picker. It loads only when it is about to scroll into view. */
export function DesignPicture({ designKey, background, ...names }: PictureProps & { designKey: string; background?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "300px" });
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);
  const Picture = PICTURES[designKey];
  return (
    <div ref={box} className="h-full w-full overflow-hidden" style={{ background }} aria-hidden="true">
      {near && <Suspense fallback={null}><Picture {...names} /></Suspense>}
    </div>
  );
}
