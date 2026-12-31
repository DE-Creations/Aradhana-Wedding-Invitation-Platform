import { useEffect, useRef, useState } from "react";

/** The invitation is laid out at this 9:16 phone size, then scaled to fit the window. */
const SCREEN_WIDTH = 405;
const SCREEN_HEIGHT = 720;
const BEZEL = 12;

const BIG_SCREEN = "(min-width: 768px) and (min-height: 500px)";

/** Marks the copy of the page that runs inside the frame (the server skips view tracking for it). */
export const FRAMED_PARAM = "framed";

/**
 * True when the page should be shown inside a phone frame instead of filling the window.
 * In the copy that runs inside the frame it hides the scrollbar, as on a real phone.
 */
export function usePhoneFrame(): boolean {
  const [insideFrame] = useState(
    () => window.self !== window.top || new URLSearchParams(window.location.search).has(FRAMED_PARAM),
  );

  useEffect(() => {
    if (!insideFrame) return;
    const style = document.createElement("style");
    style.textContent = "html{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}";
    document.head.appendChild(style);
    return () => style.remove();
  }, [insideFrame]);

  const [bigScreen, setBigScreen] = useState(() => window.matchMedia(BIG_SCREEN).matches);

  useEffect(() => {
    const query = window.matchMedia(BIG_SCREEN);
    const update = () => setBigScreen(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return bigScreen && !insideFrame;
}

const fitScale = () => Math.min(1.25, (window.innerHeight - 48) / (SCREEN_HEIGHT + BEZEL * 2));

/**
 * Shows the current page inside a phone on big screens. An iframe gives the design a
 * real phone-sized viewport, so its full-screen covers, fixed buttons and responsive
 * styles behave exactly as they do on a guest's phone.
 */
export function PhoneFrame({ title, backdrop }: { title: string; backdrop?: string | null }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(fitScale);
  const [src] = useState(() => {
    const url = new URL(window.location.href);
    url.searchParams.set(FRAMED_PARAM, "1");
    return url.toString();
  });

  useEffect(() => {
    const update = () => setScale(fitScale());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const width = SCREEN_WIDTH + BEZEL * 2;
  const height = SCREEN_HEIGHT + BEZEL * 2;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#14110f]"
      // Scrolling anywhere on the page moves the invitation, not only over the phone.
      onWheel={(e) => frameRef.current?.contentWindow?.scrollBy({ top: e.deltaY })}
    >
      {backdrop && (
        <img src={backdrop} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl" />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at center, rgba(20,17,15,0.2) 0%, rgba(20,17,15,0.75) 100%)" }}
      />

      <div className="relative" style={{ width: width * scale, height: height * scale }}>
        <div
          className="absolute left-0 top-0 rounded-[52px] bg-[#0b0b0d] shadow-[0_40px_120px_rgba(0,0,0,0.65)] ring-1 ring-[#C9A96E]/50"
          style={{ width, height, padding: BEZEL, transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          <iframe
            ref={frameRef}
            src={src}
            title={title}
            allow="autoplay"
            className="block h-full w-full rounded-[40px] border-0 bg-[#14110f]"
            onLoad={() => frameRef.current?.focus()}
          />
          <span className="absolute -right-[3px] top-40 h-16 w-[3px] rounded-r bg-[#2b2b30]" aria-hidden="true" />
          <span className="absolute -left-[3px] top-32 h-10 w-[3px] rounded-l bg-[#2b2b30]" aria-hidden="true" />
          <span className="absolute -left-[3px] top-48 h-10 w-[3px] rounded-l bg-[#2b2b30]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export default PhoneFrame;
