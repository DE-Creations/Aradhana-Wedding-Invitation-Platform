import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import type { CollectionInvitationProps } from "../CollectionInvitation";
import { SceneFilm } from "./SceneFilm";
import "./film.css";

export type PageProps = Omit<CollectionInvitationProps, "design">;

/** What every page needs to know, worked out once. */
export function weddingFacts({ wedding: w, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo }: PageProps) {
  const first = ceremonyEvents[0];
  const date = first?.date ? new Date(`${first.date}T00:00:00`) : null;
  return {
    first,
    /** The wedding day, or null while it is missing or not valid. */
    day: date && !Number.isNaN(date.getTime()) ? date : null,
    tableEnabled: !!tableInfo?.enabled,
    contacts: [w.contact_number_1, w.contact_number_2].filter(Boolean) as string[],
    photos: [coupleMainImage, ...coupleGalleryImages].filter(Boolean) as string[],
    parents: ([["Parents of the bride", w.bride_parents_names], ["Parents of the groom", w.groom_parents_names]] as const).filter(([, names]) => names),
  };
}

/** First screen: the opening film's last picture, filling exactly one screen, with the content on top. */
export const FilmScreen = ({ still, film, start, alt, inPicture, children }: {
  still: string;
  /** Loop that brings the picture to life. */
  film?: string;
  start: boolean;
  alt: string;
  /** Placed on the painting itself, in percent of its size. */
  inPicture?: ReactNode;
  children: ReactNode;
}) => (
  <header className="film-screen">
    <div className="film-box">
      <img src={still} alt={alt} width={1080} height={1910} {...{ fetchpriority: "high" }} />
      {film && <SceneFilm film={film} start={start} />}
      {inPicture}
    </div>
    {children}
  </header>
);

export const Contacts = ({ numbers }: { numbers: string[] }) => (
  <div className="film-contacts">
    {numbers.map((number) => <a key={number} href={`tel:${number}`} className="col-btn col-btn--line"><Phone size={15} /> {number}</a>)}
  </div>
);

export const Credit = () => (
  <div className="film-credit">
    <p>&copy; {new Date().getFullYear()} <a href="https://www.aradhana.vip" target="_blank" rel="noopener noreferrer">Aradhana</a>. All rights reserved.</p>
    <p>Designed &amp; developed by <a href="https://www.decreations.lk" target="_blank" rel="noopener noreferrer">DE Creations</a></p>
  </div>
);
