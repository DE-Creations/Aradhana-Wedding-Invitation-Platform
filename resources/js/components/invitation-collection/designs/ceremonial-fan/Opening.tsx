import { heroNameStyle } from "@/lib/scripts";
import type { OpeningProps } from "../../../invitation/openings/types";
import { useFilmOpening } from "../../film/useFilmOpening";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";

/** Ceremonial Fan opening: a film of the great sesath turning, while the view draws back to the couple beneath it. */
export function SesathOpening({ brideName, groomName, guestName, onOpen, onReveal }: OpeningProps) {
  const { stage, cover, film: player } = useFilmOpening({ onOpen, onReveal }, { hold: 100, fade: 700 });

  return (
    <div {...cover} className={`cf-cover is-${stage}`}>
      <div className="cf-film">
        <img src={still} alt="" />
        <video {...player} src={film} poster={still} />
        <i className="cf-ring" />
      </div>
      <div className="cf-plate">
        {guestName && <p className="cf-plate__dear font-t-body">Dear {guestName}</p>}
        <p className="cf-plate__names cf-gold font-t-heading" style={heroNameStyle(brideName ?? "", groomName ?? "")}>
          {brideName} &amp; {groomName}
        </p>
        <p className="cf-plate__hint font-t-body">Tap the fan to open</p>
      </div>
    </div>
  );
}
