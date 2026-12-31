import { heroNameStyle } from "@/lib/scripts";
import type { OpeningProps } from "../../../invitation/openings/types";
import { useFilmOpening } from "../../film/useFilmOpening";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";

/** Lakeside Poruwa opening: a film of the lotus seal lifting, the silk flap folding back and the card sliding out. */
export function SealOpening({ brideName, groomName, guestName, onOpen, onReveal }: OpeningProps) {
  // At 3.55 seconds the blank card lies still enough to carry the names.
  const { stage, cover, film: player } = useFilmOpening({ onOpen, onReveal }, { cardAt: 3.55, hold: 1100, fade: 700 });

  return (
    <div {...cover} className={`lp-cover is-${stage}`}>
      <div className="lp-envelope">
        <img src={still} alt="" className="lp-envelope__top" />
        <img src={still} alt="" />
        <video {...player} src={film} poster={still} />
        <i className="lp-ring" />
        <div className="lp-card">
          <p className="font-t-body">You are invited</p>
          <p className="lp-card__names font-t-heading" style={heroNameStyle(brideName ?? "", groomName ?? "")}>{brideName}<span>&amp;</span>{groomName}</p>
        </div>
      </div>
      <div className="lp-seal-text">
        {guestName && <p className="lp-seal-text__dear font-t-body">Dear {guestName}</p>}
        <p className="lp-seal-text__names font-t-heading" style={heroNameStyle(brideName ?? "", groomName ?? "")}>
          {brideName} <span>&amp;</span> {groomName}
        </p>
        <p className="lp-seal-text__hint font-t-body">Tap the lotus to open</p>
      </div>
    </div>
  );
}
