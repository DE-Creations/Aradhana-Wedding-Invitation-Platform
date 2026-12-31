import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Phone } from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { heroNameStyle } from "@/lib/scripts";
import { formatTime12, type CeremonyEvent } from "../../../invitation/animated/types";
import { CountdownTimer } from "../../../invitation/CountdownTimer";
import { FooterQuickLinks } from "../../../invitation/FooterQuickLinks";
import { HeroActions } from "../../../invitation/HeroActions";
import { Reveal } from "../../../invitation/Reveal";
import { RsvpSection } from "../../../invitation/RsvpModal";
import { YourTableSection } from "../../../invitation/YourTableSection";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Ambience } from "../../Ambience";
import type { CollectionInvitationProps } from "../../CollectionInvitation";
import { SceneFilm } from "../../film/SceneFilm";
import { useFilmHandover } from "../../film/useFilmHandover";
import { FanGallery } from "./FanGallery";
import { SpinReveal } from "./SpinReveal";
import flags from "./art/flags.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";
import sesath from "./art/sesath.webp";
import table from "./art/table.webp";

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const } },
};

/** Turned rings of red, yellow and black, as on Matale lacquer. */
const Lacquer = () => <div className="cf-lacquer" aria-hidden="true" />;

const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <img src={sesath} alt="" width={46} height={46} loading="lazy" className="cf-crest" />
    <p className="cf-small">{small}</p>
    <h2 className="cf-title cf-gold font-t-heading">{children}</h2>
  </Reveal>
);

/** One ceremony on a tall Kandyan flag hanging from the sesath's pole. */
const Flag = ({ event }: { event: CeremonyEvent }) => (
  <Reveal>
    <article className="cf-flag">
      <div>
        <h3 className="cf-gold font-t-heading">{event.label}</h3>
        <p className="cf-flag__time font-t-heading">{formatTime12(event.start_time)}{event.end_time && <small> to {formatTime12(event.end_time)}</small>}</p>
        {event.poruwa_time && <p className="cf-flag__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
        <p className="col-soft">{formatLongDate(event.date)}</p>
        <p className="cf-flag__venue">{event.venue}</p>
        {event.google_maps_link && (
          <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-4"><MapPin size={15} /> View on Map</a>
        )}
      </div>
    </article>
  </Reveal>
);

/** Ceremonial Fan: a sunset manor courtyard above black lacquer, under the royal sunshade. */
export function SesathPage({
  revealed,
  wedding: w,
  guest = null,
  eventToken,
  coupleMainImage,
  coupleGalleryImages = [],
  ceremonyEvents = [],
  tableInfo = null,
}: Omit<CollectionInvitationProps, "design">) {
  const first = ceremonyEvents[0];
  const day = first?.date ? new Date(`${first.date}T00:00:00`) : null;
  const tableEnabled = !!tableInfo?.enabled;
  const contacts = [w.contact_number_1, w.contact_number_2].filter(Boolean) as string[];
  const photos = [coupleMainImage, ...coupleGalleryImages].filter(Boolean) as string[];
  const parents = [["Parents of the bride", w.bride_parents_names], ["Parents of the groom", w.groom_parents_names]].filter(([, names]) => names);
  const handover = useFilmHandover(revealed);

  return (
    <div className="col-root cf-root font-t-body">
      {revealed && <Ambience shapes={["petal", "blossom", "petal"]} colors={["#FFFDF6", "#C8313C", "#F0C368"]} />}

      <header className={`cf-hero ${revealed ? "is-live" : ""}`}>
        <motion.div className="cf-hero__text" variants={{ visible: { transition: { staggerChildren: 0.2, delayChildren: 0.5 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <motion.p variants={rise} className="cf-hero__eyebrow">Together with their families</motion.p>
          <motion.h1 variants={rise} className="cf-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name}<span>&amp;</span>{w.groom_name}
          </motion.h1>
          <motion.p variants={rise} className="cf-hero__line">welcome you to their wedding</motion.p>
        </motion.div>
        <motion.div {...handover} className="cf-scene">
          <img src={scene} alt="A painted Kandyan bride and groom beneath a royal sunshade in a manor courtyard at sunset" width={1080} height={1910} {...{ fetchpriority: "high" }} />
          <SceneFilm film={sceneFilm} start={revealed} />
        </motion.div>
        <motion.div className="cf-hero__actions" initial={{ opacity: 0 }} animate={{ opacity: revealed ? 1 : 0 }} transition={{ delay: 1.4, duration: 0.8 }}>
          <HeroActions showFindTable={tableEnabled} primaryClassName="col-btn-fill" secondaryClassName="col-btn-line" />
        </motion.div>
      </header>

      <main>
        <Lacquer />
        <section className="cf-section">
          <Title small="A royal welcome to">{guest?.guest_name || "Our Beloved Guest"}</Title>
          <Reveal animation="fadeIn">
            <p className="col-soft cf-words">The sesath is raised for those we hold in honour. Come, walk beneath it with us, and bless the day our two families become one.</p>
          </Reveal>
        </section>

        {day && !Number.isNaN(day.getTime()) && (
          <section className="cf-section cf-section--red">
            <Reveal>
              <p className="cf-small">Beneath the fan</p>
              <h2 className="cf-title cf-gold font-t-heading">Our Wedding Day</h2>
            </Reveal>
            <SpinReveal>
              <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
              <strong className="font-t-heading">{day.getDate()}</strong>
              <span>{day.toLocaleDateString("en-US", { month: "long" })}</span>
              <span>{day.getFullYear()}</span>
            </SpinReveal>
            <Reveal className="cf-count">
              <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} boxClassName="cf-count__box" numberClassName="font-t-heading lining-nums" labelClassName="col-soft" separatorClassName="hidden" />
              <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-8"><Calendar size={15} /> Add to Calendar</a>
            </Reveal>
          </section>
        )}

        {parents.length > 0 && (
          <section className="cf-section">
            <Title small="With the blessings of">Our Families</Title>
            <div className="cf-parents">
              {parents.map(([side, names]) => (
                <Reveal key={side} className="cf-parents__side">
                  <p className="col-eyebrow">{side}</p>
                  <p className="font-t-heading cf-parents__names">{names}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {ceremonyEvents.length > 0 && (
          <section className="cf-section cf-section--events">
            <Title small="Join us for">The Celebration</Title>
            <div className="cf-flags">{ceremonyEvents.map((event, i) => <Flag key={`${event.label}-${i}`} event={event} />)}</div>
          </section>
        )}

        {tableEnabled && (
          <section className="cf-section">
            <Reveal animation="scaleIn"><img src={table} alt="" className="cf-table" width={900} height={900} loading="lazy" /></Reveal>
            <Reveal>
              <YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="cf-place" subTextClassName="col-soft" accentClassName="col-accent" />
            </Reveal>
          </section>
        )}

        {photos.length > 0 && (
          <section className="cf-section cf-section--photos">
            <Title small="Moments we treasure">Our Story in Pictures</Title>
            <Reveal animation="fadeIn"><FanGallery images={photos} /></Reveal>
          </section>
        )}

        <Lacquer />
        <section id="rsvp" className="col-section cf-section">
          <Reveal animation="fadeIn">
            <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="cf-red" subTextClassName="col-soft" modalClassName="col-modal cf-ivory" modalTextClassName="" />
          </Reveal>
        </section>

        {contacts.length > 0 && (
          <section className="cf-section">
            <Title small="Get in touch">Any Questions?</Title>
            <Reveal className="mt-6 flex flex-wrap justify-center gap-3">
              {contacts.map((number) => <a key={number} href={`tel:${number}`} className="col-btn col-btn--line"><Phone size={15} /> {number}</a>)}
            </Reveal>
          </section>
        )}
      </main>

      <footer className="cf-footer">
        <Reveal animation="fadeIn">
          <p className="cf-small">With love and gratitude</p>
          <p className="cf-title cf-gold font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
          <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="mt-5 px-4" />
        </Reveal>
        <div className="cf-row" aria-hidden="true"><img src={flags} alt="" loading="lazy" width={1600} height={560} /></div>
        <Lacquer />
        <div className="cf-credit">
          <p>&copy; {new Date().getFullYear()} <a href="https://www.aradhana.vip" target="_blank" rel="noopener noreferrer">Aradhana</a>. All rights reserved.</p>
          <p>Designed &amp; developed by <a href="https://www.decreations.lk" target="_blank" rel="noopener noreferrer">DE Creations</a></p>
        </div>
      </footer>
    </div>
  );
}
