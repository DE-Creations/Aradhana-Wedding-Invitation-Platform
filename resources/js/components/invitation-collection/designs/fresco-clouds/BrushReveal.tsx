import { useEffect, useRef, useState } from "react";
import { Brush } from "lucide-react";

const W = 640;
const H = 420;

/** The date lies under old dust. The guest brushes it away with a finger, like someone uncovering a fresco. */
export function BrushReveal({ day }: { day: Date }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);
  const strokes = useRef(0);
  const [touched, setTouched] = useState(false);
  const [clean, setClean] = useState(false);

  useEffect(() => {
    const pen = canvas.current?.getContext("2d");
    if (!pen) return;
    pen.fillStyle = "#B9713A";
    pen.fillRect(0, 0, W, H);
    // Uneven plaster dust
    for (let i = 0; i < 1500; i++) {
      pen.fillStyle = ["#D08A4C33", "#8A4A2233", "#E9B06D2E", "#6E371822"][i % 4];
      pen.beginPath();
      pen.arc(Math.random() * W, Math.random() * H, 2 + Math.random() * 16, 0, 7);
      pen.fill();
    }
    pen.globalCompositeOperation = "destination-out";
    pen.lineCap = pen.lineJoin = "round";
    pen.lineWidth = 92;
  }, []);

  const brush = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pen = canvas.current?.getContext("2d");
    if (!pen || clean || (e.pointerType === "mouse" && !e.buttons)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const to: [number, number] = [((e.clientX - box.left) / box.width) * W, ((e.clientY - box.top) / box.height) * H];
    const from = last.current ?? to;
    pen.beginPath();
    pen.moveTo(...from);
    pen.lineTo(to[0] + 0.1, to[1]);
    pen.stroke();
    strokes.current += Math.hypot(to[0] - from[0], to[1] - from[1]);
    last.current = to;
    setTouched(true);
    // After enough brushing, or a few taps, the rest of the dust falls away by itself.
    if (strokes.current > W * 2.6) setClean(true);
  };

  return (
    <div className="fc-dust">
      <div className="fc-dust__date" aria-hidden={!clean} aria-live="polite">
        <p>{day.toLocaleDateString("en-US", { weekday: "long" })}</p>
        <strong className="font-t-heading">{day.getDate()}</strong>
        <p className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      </div>
      <canvas ref={canvas} width={W} height={H} className={clean ? "is-clean" : ""} onPointerDown={(e) => { last.current = null; strokes.current += W * 0.5; brush(e); }} onPointerMove={brush} onPointerUp={() => (last.current = null)} />
      {!touched && (
        <button type="button" className="fb-play" onClick={() => { setTouched(true); setClean(true); }}>
          <Brush size={26} aria-hidden="true" />
          <strong>Brush here</strong>
          <span>to uncover our wedding date</span>
        </button>
      )}
      {touched && !clean && <p className="fc-dust__more">Keep brushing</p>}
    </div>
  );
}
