import { useEffect, useRef, useState } from "react";

/** Screen size of a current iPhone; the whole phone is then scaled to fit the window. */
const SCREEN_WIDTH = 393;
const SCREEN_HEIGHT = 852;
const STATUS_BAR = 54;
/** Black glass border plus the metal rim around the screen. */
const BEZEL = 11;
const RIM = 5;
const WIDTH = SCREEN_WIDTH + (BEZEL + RIM) * 2;
const HEIGHT = SCREEN_HEIGHT + (BEZEL + RIM) * 2;
const TITANIUM =
  "linear-gradient(115deg, #f1ece4 0%, #a39d94 9%, #d8d2c8 22%, #8f8a82 38%, #cfc9bf 55%, #857f77 72%, #e6e0d6 88%, #9b958c 100%)";

const BIG_SCREEN = "(min-width: 768px) and (min-height: 500px)";

const COVER_MESSAGE = "aradhana-cover";

/** Tells the phone around this page whether the opening cover is on screen, so its status bar can match. */
export function useCoverStatus(covered: boolean) {
  useEffect(() => {
    if (window.self !== window.top) window.parent.postMessage({ type: COVER_MESSAGE, covered }, window.location.origin);
  }, [covered]);
}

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
    // Lets a cover centre its artwork on the whole phone, including the status bar above the page.
    if (window.self !== window.top) style.textContent += `:root{--phone-top:${STATUS_BAR}px}`;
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

const fitScale = () => Math.min(1.1, (window.innerHeight - 36) / HEIGHT);

/** True when dark text is readable on this #rrggbb colour. */
const isLight = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150;
};

function StatusBar({ color }: { color: string }) {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="flex items-center justify-between pl-[52px] pr-[34px] pt-1 font-sans"
      style={{ height: STATUS_BAR, background: color, color: isLight(color) ? "#1b1714" : "#ffffff", transition: "background-color 0.7s ease, color 0.7s ease" }}
      aria-hidden="true"
    >
      <span className="text-[16px] font-semibold tabular-nums">
        {time.getHours() % 12 || 12}:{String(time.getMinutes()).padStart(2, "0")}
      </span>
      <svg width="78" height="14" viewBox="0 0 78 14" fill="currentColor">
        <rect y="8.5" width="3.2" height="4.5" rx="1" /><rect x="5" y="6" width="3.2" height="7" rx="1" />
        <rect x="10" y="3.2" width="3.2" height="9.8" rx="1" /><rect x="15" y="0.5" width="3.2" height="12.5" rx="1" />
        <path d="M33 3.4c2.6 0 5 1 6.7 2.7l1.3-1.4A11.4 11.4 0 0 0 33 1.4c-3.1 0-6 1.2-8 3.3l1.3 1.4A9.6 9.6 0 0 1 33 3.4Zm0 3.9c1.5 0 2.9.6 3.9 1.6l1.4-1.4A7.6 7.6 0 0 0 33 5.3a7.6 7.6 0 0 0-5.3 2.2l1.4 1.4c1-1 2.4-1.6 3.9-1.6Zm0 3.8-2.4-.3a3.4 3.4 0 0 1 4.8 0L33 13.2l-2.4-2.4Z" />
        <rect x="48.6" y="1.1" width="24" height="11.8" rx="3.6" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
        <rect x="50.4" y="2.9" width="20.4" height="8.2" rx="2.1" /><path d="M74.2 5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2Z" opacity="0.5" />
      </svg>
    </div>
  );
}

function Button({ side, top, height }: { side: "left" | "right"; top: number; height: number }) {
  return (
    <span
      className="absolute w-[6px] rounded-[2px]"
      style={{ [side]: -3, top, height, background: "linear-gradient(180deg, #6f6a63, #c9c3b9 12%, #a8a299 85%, #5f5a54)" }}
      aria-hidden="true"
    />
  );
}

interface PhoneFrameProps {
  title: string;
  backdrop?: string | null;
  /** Page colour of the design, used for the status bar. */
  color?: string;
  /** Colour along the top of the design's opening cover; the status bar uses it until the cover is gone. */
  coverColor?: string;
}

/**
 * Shows the current page inside an iPhone on big screens. An iframe gives the design a
 * real phone-sized viewport, so its full-screen covers, fixed buttons and responsive
 * styles behave exactly as they do on a guest's phone. The phone itself never moves.
 */
export function PhoneFrame({ title, backdrop, color = "#14110f", coverColor = color }: PhoneFrameProps) {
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

  const [covered, setCovered] = useState(false);
  useEffect(() => {
    const update = (e: MessageEvent) => {
      if (e.source === frameRef.current?.contentWindow && e.data?.type === COVER_MESSAGE) setCovered(!!e.data.covered);
    };
    window.addEventListener("message", update);
    return () => window.removeEventListener("message", update);
  }, []);
  const screenColor = covered ? coverColor : color;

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
        style={{ background: "radial-gradient(circle at center, rgba(20,17,15,0.1) 0%, rgba(20,17,15,0.72) 100%)" }}
      />

      <div className="relative shrink-0" style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}>
        {/* Soft shadow behind the phone */}
        <div
          className="absolute inset-4 bg-black/70 blur-[46px]"
          style={{ borderRadius: 64, transform: "translateY(34px)" }}
          aria-hidden="true"
        />
        <Button side="left" top={168} height={34} />
        <Button side="left" top={230} height={64} />
        <Button side="left" top={308} height={64} />
        <Button side="right" top={252} height={102} />

        {/* Front: metal rim, black glass border, screen */}
        <div className="absolute inset-0" style={{ borderRadius: 64, background: TITANIUM, padding: RIM, boxShadow: "inset 0 0 2px 1px rgba(255,255,255,0.55)" }}>
          <div className="h-full w-full bg-[#050506] shadow-[inset_0_0_3px_1px_rgba(255,255,255,0.16)]" style={{ borderRadius: 59, padding: BEZEL }}>
            <div
              className="relative flex h-full w-full flex-col overflow-hidden"
              style={{ borderRadius: 48, background: screenColor }}
            >
              <StatusBar color={screenColor} />
              <iframe
                ref={frameRef}
                src={src}
                title={title}
                allow="autoplay"
                className="block w-full flex-1 border-0"
                onLoad={() => frameRef.current?.focus()}
              />
              {/* Dynamic Island with its camera */}
              <span className="pointer-events-none absolute left-1/2 top-[11px] h-[35px] w-[122px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true">
                <span
                  className="absolute right-[11px] top-[11.5px] h-3 w-3 rounded-full"
                  style={{ background: "radial-gradient(circle at 40% 35%, #3d4f86 0 12%, #141a33 38%, #07080f 70%)" }}
                />
              </span>
              <span className="pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-[136px] -translate-x-1/2 rounded-full" style={{ backdropFilter: "blur(6px) grayscale(1) invert(1) contrast(9)", WebkitBackdropFilter: "blur(6px) grayscale(1) invert(1) contrast(9)" }} aria-hidden="true" />
              {/* Light falling across the glass */}
              <span
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(118deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.03) 20%, transparent 32%)" }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhoneFrame;
