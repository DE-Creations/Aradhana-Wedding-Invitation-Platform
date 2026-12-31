import { useState, type CSSProperties, type ReactNode } from "react";
import { Flame } from "lucide-react";
import dark from "./art/lamp-dark.webp";
import lit from "./art/lamp.webp";

/** The six side flames, as a share of the picture's width, in the order they catch light. */
const FLAMES = [0.409, 0.518, 0.366, 0.558, 0.328, 0.593];

/** The wedding date waits in the dark until the guest lights the brass lamp. */
export function LampReveal({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  const light = () => setShown(true);

  return (
    <div className={`rp-light ${shown ? "is-lit" : ""}`}>
      <div className="rp-light__lamp" onClick={light}>
        <img src={dark} alt="" width={900} height={900} loading="lazy" />
        {FLAMES.map((x, i) => (
          <i key={x} style={{ backgroundImage: `url("${lit}")`, "--x": `${x * 100}%`, "--wait": `${0.1 + i * 0.16}s` } as CSSProperties} />
        ))}
        <img src={lit} alt="" width={900} height={900} loading="lazy" className="rp-light__full" />
        {!shown && <span className="rp-light__spark" aria-hidden="true" />}
      </div>
      <div className="rp-light__below">
        <div className="rp-light__date" aria-hidden={!shown}>{children}</div>
        {!shown && (
          <button type="button" className="rp-light__button" onClick={light}>
            <Flame size={26} aria-hidden="true" />
            <span><strong>Light the lamp</strong>to see our wedding date</span>
          </button>
        )}
      </div>
    </div>
  );
}
