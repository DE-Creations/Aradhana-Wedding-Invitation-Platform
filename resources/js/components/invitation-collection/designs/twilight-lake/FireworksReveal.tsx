import { useEffect, useRef, useState } from "react";

const COLORS = ["#FFD98A", "#FFFFFF", "#F7B7A3", "#9CC4FF"];
interface Spark { x: number; y: number; vx: number; vy: number; life: number; color: string }

/** A piece of night sky. The guest sends up the fireworks and the date shines in their light. */
export function FireworksReveal({ day }: { day: Date }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const sparks = useRef<Spark[]>([]);
  const timers = useRef<number[]>([]);
  const [lit, setLit] = useState(false);

  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    timers.current.forEach(clearTimeout);
  }, []);

  const burst = (x: number, y: number, color: string) => {
    for (let i = 0; i < 54; i++) {
      const angle = (i / 54) * Math.PI * 2;
      const speed = 1.3 + Math.random() * 2.4;
      sparks.current.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color });
    }
  };

  const draw = () => {
    const pen = canvas.current?.getContext("2d");
    if (!pen) return;
    // Fades the last picture a little instead of clearing it, which leaves the light trails.
    pen.globalCompositeOperation = "destination-out";
    pen.fillStyle = "rgba(0,0,0,0.13)";
    pen.fillRect(0, 0, 360, 330);
    pen.globalCompositeOperation = "lighter";
    sparks.current = sparks.current.filter((s) => s.life > 0);
    for (const s of sparks.current) {
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.975;
      s.vy = s.vy * 0.975 + 0.024;
      s.life -= 0.012;
      pen.globalAlpha = Math.max(s.life, 0);
      pen.fillStyle = s.color;
      pen.beginPath();
      pen.arc(s.x, s.y, 1.7, 0, 7);
      pen.fill();
    }
    pen.globalAlpha = 1;
    if (sparks.current.length) frame.current = requestAnimationFrame(draw);
    else pen.clearRect(0, 0, 360, 330);
  };

  const fire = () => {
    setLit(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current.forEach(clearTimeout);
    timers.current = [[180, 120], [95, 80], [268, 90], [140, 185], [235, 170]].map(([x, y], i) =>
      window.setTimeout(() => {
        burst(x, y, COLORS[i % COLORS.length]);
        cancelAnimationFrame(frame.current);
        draw();
      }, i * 420),
    );
  };

  return (
    <button type="button" className={`tl-sky ${lit ? "is-lit" : ""}`} onClick={fire} aria-live="polite">
      <canvas ref={canvas} width={360} height={330} aria-hidden="true" />
      {lit ? (
        <span className="tl-sky__date">
          <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
          <strong className="font-t-heading">{day.getDate()}</strong>
          <span className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        </span>
      ) : (
        <span className="fb-play"><strong>Light the fireworks</strong><span>to see our wedding date</span></span>
      )}
    </button>
  );
}
