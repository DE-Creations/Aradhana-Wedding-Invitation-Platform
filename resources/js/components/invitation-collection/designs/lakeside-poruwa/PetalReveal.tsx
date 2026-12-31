import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pointer } from "lucide-react";
import petals from "./art/petals.webp";

const SIZE = 560;
/** Share of the petals to brush away before the rest blow off by themselves. */
const ENOUGH = 0.4;

/** Lotus petals covering the wedding date. Guests brush them away, or use the button. */
export function PetalReveal({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const image = new Image();
    // Without this the canvas cannot be read when files come from another address (Vite, a CDN).
    image.crossOrigin = "anonymous";
    image.onload = () => {
      ctx.drawImage(image, 0, 0, SIZE, SIZE);
      setReady(true);
    };
    // Never leave the date hidden because a picture failed to load.
    image.onerror = () => setShown(true);
    image.src = petals;
  }, []);

  const brush = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !last.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const to = { x: ((e.clientX - box.left) / box.width) * SIZE, y: ((e.clientY - box.top) / box.height) * SIZE };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = 104;
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    last.current = to;
  }, []);

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    setTouched(true);
    last.current = { x: ((e.clientX - box.left) / box.width) * SIZE - 0.1, y: ((e.clientY - box.top) / box.height) * SIZE };
    brush(e);
  };

  const stop = () => {
    const ctx = canvas.current?.getContext("2d");
    if (!last.current || !ctx) return;
    last.current = null;
    // A sample of the pixels is plenty to judge how much is left.
    const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
    let seen = 0;
    let cleared = 0;
    for (let y = 0; y < SIZE; y += 8)
      for (let x = 0; x < SIZE; x += 5) {
        if (Math.hypot(x - SIZE / 2, y - SIZE / 2) > SIZE * 0.45) continue;
        seen++;
        if (data[(y * SIZE + x) * 4 + 3] < 40) cleared++;
      }
    if (cleared / seen > ENOUGH) setShown(true);
  };

  return (
    <>
      <div className={`lp-reveal ${shown ? "is-shown" : ""}`}>
        <div className="lp-reveal__date" aria-hidden={!shown} style={{ visibility: ready || shown ? "visible" : "hidden" }}>{children}</div>
        <canvas
          ref={canvas}
          width={SIZE}
          height={SIZE}
          aria-hidden="true"
          onPointerDown={start}
          onPointerMove={brush}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
        {ready && !touched && !shown && <span className="lp-reveal__hand" aria-hidden="true"><Pointer size={26} /></span>}
        {shown && Array.from({ length: 12 }, (_, i) => <i key={i} className="lp-reveal__petal" style={{ "--turn": `${i * 30}deg`, animationDelay: `${(i % 4) * 45}ms` } as React.CSSProperties} />)}
      </div>
      {shown ? (
        <p className="lp-reveal__done">We can't wait to see you</p>
      ) : (
        <button type="button" className="lp-reveal__button" onClick={() => setShown(true)}>
          <strong>Our date is hidden here</strong>
          <span>Brush the petals away, or tap here</span>
        </button>
      )}
    </>
  );
}
