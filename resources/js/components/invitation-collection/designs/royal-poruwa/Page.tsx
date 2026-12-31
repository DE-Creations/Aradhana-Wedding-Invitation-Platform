import type { CSSProperties, ReactNode } from "react";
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
import { FrameGallery } from "./FrameGallery";
import { LampReveal } from "./LampReveal";
import band from "./art/band.webp";
import medallion from "./art/medallion.webp";
import procession from "./art/procession.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } },
};

const Band = () => <div className="rp-band" aria-hidden="true" />;

const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <p className="rp-small">{small}</p>
    <h2 className="rp-title rp-gold font-t-heading">{children}</h2>
    <div className="rp-rule" aria-hidden="true"><img src={medallion} alt="" width={34} height={34} loading="lazy" /></div>
  </Reveal>
);

/** One ceremony on an ivory plaque under a carved gold crest. */
const Plaque = ({ event }: { event: CeremonyEvent }) => (
  <Reveal>
    <article className="rp-ivory rp-plaque">
      <img src={medallion} alt="" width={64} height={64} loading="lazy" className="rp-plaque__seal" />
      <h3 className="font-t-heading">{event.label}</h3>
      <p className="rp-plaque__time font-t-heading">{formatTime12(event.start_time)}{event.end_time && <small> to {formatTime12(event.end_time)}</small>}</p>
      {event.poruwa_time && <p className="rp-plaque__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
      <p className="col-soft">{formatLongDate(event.date)}</p>
      <p className="rp-plaque__venue">{event.venue}</p>
      {event.google_maps_link && (
        <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-4"><MapPin size={15} /> View on Map</a>
      )}
    </article>
  </Reveal>
);

/** Royal Poruwa: the drapes open on a lamp-lit palace hall, and the picture draws back into the first screen. */
export function RoyalPage({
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
    <div className="col-root rp-root font-t-body" style={{ "--rp-band": `url("${band}")` } as CSSProperties}>
      {revealed && <Ambience shapes={["petal", "blossom", "petal"]} colors={["#FFFDF6", "#FFF1D2", "#F0C368"]} />}

      <header className="rp-hero">
        <motion.div className="rp-hero__text" variants={{ visible: { transition: { staggerChildren: 0.2, delayChildren: 0.5 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <motion.p variants={rise} className="col-eyebrow">Together with their families</motion.p>
          <motion.h1 variants={rise} className="rp-names rp-gold font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name}<span>&amp;</span>{w.groom_name}
          </motion.h1>
          <motion.p variants={rise} className="rp-hero__line">invite you to their wedding</motion.p>
        </motion.div>
        <motion.div {...handover} className="rp-scene">
          <img src={scene} alt="A painted Kandyan bride and groom on a golden poruwa in a lamp-lit hall" width={1080} height={1910} {...{ fetchpriority: "high" }} />
          <SceneFilm film={sceneFilm} start={revealed} />
        </motion.div>
        <motion.div className="rp-hero__actions" initial={{ opacity: 0 }} animate={{ opacity: revealed ? 1 : 0 }} transition={{ delay: 1.4, duration: 0.8 }}>
          <HeroActions showFindTable={tableEnabled} primaryClassName="col-btn-fill" secondaryClassName="col-btn-line" />
        </motion.div>
      </header>

      <main>
        <Band />
        <section className="rp-section">
          <Title small="Dear">{guest?.guest_name || "Beloved Guest"}</Title>
          <Reveal animation="fadeIn">
            <p className="col-soft rp-words">With drums, lamps and the blessings of our elders, we step onto the poruwa. Nothing would honour us more than having you there.</p>
          </Reveal>
        </section>

        {day && !Number.isNaN(day.getTime()) && (
          <section className="rp-section rp-section--day">
            <Title small="At the auspicious hour">Our Wedding Day</Title>
            <LampReveal>
              <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
              <strong className="rp-gold font-t-heading">{day.getDate()}</strong>
              <span>{day.toLocaleDateString("en-US", { month: "long" })} {day.getFullYear()}</span>
            </LampReveal>
            <Reveal className="rp-count">
              <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} boxClassName="rp-count__box" numberClassName="font-t-heading lining-nums" labelClassName="col-soft" separatorClassName="hidden" />
              <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-8"><Calendar size={15} /> Add to Calendar</a>
            </Reveal>
          </section>
        )}

        {parents.length > 0 && (
          <>
            <Band />
            <section className="rp-section">
              <Title small="With the blessings of">Our Families</Title>
              <div className="rp-parents">
                {parents.map(([side, names]) => (
                  <Reveal key={side}>
                    <p className="col-eyebrow">{side}</p>
                    <p className="font-t-heading rp-parents__names">{names}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}

        {ceremonyEvents.length > 0 && (
          <>
            <Band />
            <section className="rp-section">
              <Title small="Join us for">The Celebration</Title>
              <div className="rp-plaques">{ceremonyEvents.map((event, i) => <Plaque key={`${event.label}-${i}`} event={event} />)}</div>
            </section>
          </>
        )}

        {tableEnabled && (
          <section className="rp-section">
            <Reveal>
              <YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="rp-ivory rp-place" subTextClassName="col-soft" accentClassName="col-accent" />
            </Reveal>
          </section>
        )}

        {photos.length > 0 && (
          <section className="rp-section rp-section--wide">
            <Title small="Moments we treasure">Our Story in Pictures</Title>
            <Reveal animation="fadeIn"><FrameGallery images={photos} /></Reveal>
          </section>
        )}

        <Band />
        <section id="rsvp" className="col-section rp-section">
          <Reveal animation="fadeIn">
            <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="col-accent" subTextClassName="col-soft" modalClassName="col-modal rp-ivory" modalTextClassName="" />
          </Reveal>
        </section>

        {contacts.length > 0 && (
          <section className="rp-section">
            <Title small="Get in touch">Any Questions?</Title>
            <Reveal className="flex flex-wrap justify-center gap-3">
              {contacts.map((number) => <a key={number} href={`tel:${number}`} className="col-btn col-btn--line"><Phone size={15} /> {number}</a>)}
            </Reveal>
          </section>
        )}
      </main>

      <footer className="rp-footer">
        <Reveal animation="fadeIn">
          <p className="rp-small">With love and gratitude</p>
          <p className="rp-title rp-gold font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
          <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="px-4" />
        </Reveal>
        {/* The wedding procession walks past without end. */}
        <div className="rp-procession" aria-hidden="true">
          <div>{[0, 1, 2, 3].map((i) => <img key={i} src={procession} alt="" loading="lazy" width={1600} height={417} />)}</div>
        </div>
        <Band />
        <div className="rp-credit">
          <p>&copy; {new Date().getFullYear()} <a href="https://www.aradhana.vip" target="_blank" rel="noopener noreferrer">Aradhana</a>. All rights reserved.</p>
          <p>Designed &amp; developed by <a href="https://www.decreations.lk" target="_blank" rel="noopener noreferrer">DE Creations</a></p>
        </div>
      </footer>
    </div>
  );
}
