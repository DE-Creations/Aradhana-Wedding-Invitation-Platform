import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { heroNameStyle } from "@/lib/scripts";
import { formatTime12 } from "../../../invitation/animated/types";
import { CountdownTimer } from "../../../invitation/CountdownTimer";
import { FooterQuickLinks } from "../../../invitation/FooterQuickLinks";
import { HeroActions } from "../../../invitation/HeroActions";
import { Reveal } from "../../../invitation/Reveal";
import { RsvpSection } from "../../../invitation/RsvpModal";
import { YourTableSection } from "../../../invitation/YourTableSection";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Ambience } from "../../Ambience";
import { Contacts, Credit, FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { SlowGallery } from "./SlowGallery";
import pond from "./art/pond.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const } },
};

const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <p className="ge-small">{small}</p>
    <h2 className="ge-title font-t-heading">{children}</h2>
  </Reveal>
);

/** Golden Ewer: the water blessing of the poruwa over a misty lotus pond, in pearl, jade and gold. */
export function EwerPage(props: PageProps) {
  const { revealed, wedding: w, guest = null, eventToken, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo = null } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root ge-root font-t-body">
      {revealed && <Ambience shapes={["petal", "blossom", "petal"]} colors={["#FFFFFF", "#F6D3DA", "#EBD9A6"]} />}

      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="Water is poured from a golden ewer over the couple's joined fingers">
        <motion.div className="ge-hero" variants={{ visible: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <motion.p variants={rise} className="ge-hero__small">The wedding of</motion.p>
          <motion.h1 variants={rise} className="ge-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name} <span>&amp;</span><br />{w.groom_name}
          </motion.h1>
          {day && <motion.p variants={rise} className="ge-hero__date">{formatLongDate(first.date)}</motion.p>}
          <motion.div variants={rise} className="ge-hero__actions">
            <HeroActions showFindTable={tableEnabled} primaryClassName="ge-btn-gold" secondaryClassName="ge-btn-pearl" />
          </motion.div>
        </motion.div>
      </FilmScreen>

      <main>
        <section className="ge-section ge-greeting">
          <Title small="With love, we invite">{guest?.guest_name || "Our Beloved Guest"}</Title>
          <Reveal animation="fadeIn"><p className="ge-words">As water is poured to join two hands, two families become one. We would be so happy to have you beside us, to witness our promise and bless the years ahead.</p></Reveal>
        </section>

        {coupleMainImage && (
          <Reveal animation="fadeIn">
            {/* The couple's own photo, standing at the edge of the pond with its reflection below */}
            <div className="ge-portrait">
              <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" />
              <div aria-hidden="true"><img src={coupleMainImage} alt="" loading="lazy" /></div>
            </div>
          </Reveal>
        )}

        {day && (
          <section className="ge-section ge-date">
            <Reveal>
              <p className="ge-small">Our wedding day</p>
              <div className="ge-day font-t-heading">
                <span>{day.toLocaleDateString("en-US", { month: "long" })}</span>
                <strong>{day.getDate()}</strong>
                <span>{day.getFullYear()}</span>
              </div>
              <p className="ge-day__week">{day.toLocaleDateString("en-US", { weekday: "long" })}{first.start_time && ` at ${formatTime12(first.start_time)}`}</p>
              <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} className="ge-count" boxClassName="ge-count__drop" numberClassName="font-t-heading lining-nums" labelClassName="col-soft" separatorClassName="hidden" />
              <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-8"><Calendar size={15} /> Add to Calendar</a>
            </Reveal>
          </section>
        )}

        {ceremonyEvents.length > 0 && (
          <section className="ge-section">
            <Title small="Ceremony details">The Celebration</Title>
            {/* All events are tied on one white thread, as in the ceremony */}
            <div className="ge-thread">
              {ceremonyEvents.map((event, i) => (
                <Reveal key={`${event.label}-${i}`} className="ge-event">
                  <h3 className="font-t-heading">{event.label}</h3>
                  <p className="ge-event__time font-t-heading">{formatTime12(event.start_time)}{event.end_time && ` to ${formatTime12(event.end_time)}`}</p>
                  {event.poruwa_time && <p className="col-accent font-semibold">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
                  <p className="col-soft">{formatLongDate(event.date)}</p>
                  <p className="font-semibold">{event.venue}</p>
                  {event.google_maps_link && <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-4"><MapPin size={15} /> View on Map</a>}
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {parents.length > 0 && (
          <section className="ge-section ge-section--jade">
            <Title small="With the blessings of">Our Families</Title>
            <div className="ge-parents">
              {parents.map(([side, names]) => (
                <Reveal key={side}>
                  <p className="col-eyebrow">{side}</p>
                  <p className="font-t-heading">{names}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {coupleGalleryImages.length > 0 && (
          <section className="ge-section ge-section--photos">
            <Title small="Our journey">Quiet Moments</Title>
            <Reveal animation="fadeIn"><SlowGallery images={coupleGalleryImages} /></Reveal>
          </section>
        )}

        {tableEnabled && (
          <section className="ge-section">
            <Reveal><YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="ge-card" subTextClassName="col-soft" accentClassName="col-accent" /></Reveal>
          </section>
        )}

        <section id="rsvp" className="col-section ge-section">
          <Reveal animation="fadeIn">
            <div className="ge-card ge-rsvp">
              <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="col-accent" subTextClassName="col-soft" modalClassName="col-modal" modalTextClassName="" />
            </div>
          </Reveal>
        </section>

        {contacts.length > 0 && <section className="ge-section"><Title small="Get in touch">Any Questions?</Title><Contacts numbers={contacts} /></section>}
      </main>

      <footer className="ge-footer">
        <p className="ge-small">With love and gratitude</p>
        <p className="ge-title font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
        <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="mt-5 px-4" />
        <div className="ge-pond" aria-hidden="true"><img src={pond} alt="" width={1600} height={607} loading="lazy" /></div>
        <div className="ge-credit"><Credit /></div>
      </footer>
    </div>
  );
}
