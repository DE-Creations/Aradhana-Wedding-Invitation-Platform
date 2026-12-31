import { useState, type ReactNode } from "react";
import { RotateCw } from "lucide-react";
import sesath from "./art/sesath.webp";

/** The sesath covers the wedding date. Its rings turn against each other and the middle opens. */
export function SpinReveal({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  const turn = () => setShown(true);

  return (
    <div className={`cf-spin ${shown ? "is-open" : ""}`}>
      <div className="cf-spin__disc" onClick={turn}>
        <div className="cf-spin__date" aria-hidden={!shown}>{children}</div>
        {["rim", "vine", "flame", "sun"].map((ring) => <img key={ring} src={sesath} alt="" width={760} height={760} loading="lazy" className={`cf-spin__${ring}`} />)}
      </div>
      {shown ? (
        <p className="cf-spin__done">Come and celebrate with us</p>
      ) : (
        <button type="button" className="cf-spin__button" onClick={turn}>
          <RotateCw size={26} aria-hidden="true" />
          <span><strong>Turn the fan</strong>to see our wedding date</span>
        </button>
      )}
    </div>
  );
}
