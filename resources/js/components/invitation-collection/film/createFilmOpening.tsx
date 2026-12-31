import { heroNameStyle } from "@/lib/scripts";
import type { OpeningProps } from "../../invitation/openings/types";
import { useFilmOpening } from "./useFilmOpening";
import "./film.css";

interface FilmCover {
  /** Class on the cover, for the colours of its name plate. */
  className: string;
  film: string;
  /** First picture of the film. */
  still: string;
  /** What the guest should do, for example "Tap the drum to open". */
  hint: string;
}

/** A cover that is one short film: a still picture with a name plate, which plays once the guest taps. */
export const createFilmOpening = ({ className, film, still, hint }: FilmCover) =>
  function FilmOpening({ brideName, groomName, guestName, onOpen, onReveal }: OpeningProps) {
    const { stage, cover, film: player } = useFilmOpening({ onOpen, onReveal }, { hold: 100, fade: 700 });

    return (
      <div {...cover} className={`film-cover is-${stage} ${className}`}>
        <div className="film-box">
          <img src={still} alt="" />
          <video {...player} src={film} poster={still} />
        </div>
        <div className="film-plate">
          {guestName && <p className="film-plate__dear font-t-body">Dear {guestName}</p>}
          <p className="film-plate__names font-t-heading" style={heroNameStyle(brideName ?? "", groomName ?? "")}>
            {brideName} &amp; {groomName}
          </p>
          <p className="film-plate__hint font-t-body">{hint}</p>
        </div>
      </div>
    );
  };
