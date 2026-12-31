import { heroNameStyle } from "@/lib/scripts";
import type { OpeningProps } from "../../../invitation/openings/types";
import { useFilmOpening } from "../../film/useFilmOpening";
import film from "./art/opening.mp4";
import still from "./art/opening.webp";

/** Royal Poruwa opening: a film of the lotus clasp parting and the velvet drapes drawing back onto the couple. */
export function DrapesOpening({ brideName, groomName, guestName, onOpen, onReveal }: OpeningProps) {
  const { stage, cover, film: player } = useFilmOpening({ onOpen, onReveal }, { hold: 100, fade: 700 });

  return (
    <div {...cover} className={`rp-cover is-${stage}`}>
      <div className="rp-drapes">
        <img src={still} alt="" />
        <video {...player} src={film} poster={still} />
        <i className="rp-ring" />
      </div>
      <div className="rp-tag">
        {guestName && <p className="rp-tag__dear font-t-body">Dear {guestName}</p>}
        <p className="rp-tag__names font-t-heading" style={heroNameStyle(brideName ?? "", groomName ?? "")}>
          {brideName} <span>&amp;</span> {groomName}
        </p>
        <p className="rp-tag__hint font-t-body">Tap the lotus to open</p>
      </div>
    </div>
  );
}
