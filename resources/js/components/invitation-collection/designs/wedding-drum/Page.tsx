import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { heroNameStyle, initialOf } from "@/lib/scripts";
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
import { DrumReveal } from "./DrumReveal";
import { ParadeGallery } from "./ParadeGallery";
import procession from "./art/procession.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <p className="wd-small">{small}</p>
    <h2 className="wd-title font-t-heading">{children}</h2>
  </Reveal>
);

/** Wedding Drum: marigold and vermilion, with the couple's photo on the face of the great drum. */
export function DrumPage(props: PageProps) {
  const { revealed, wedding: w, guest = null, eventToken, coupleMainImage, ceremonyEvents = [], tableInfo = null } = props;
  const { first, day, tableEnabled, contacts, photos, parents } = weddingFacts(props);

  return (
    <div className="col-root wd-root font-t-body">
      {revealed && <Ambience shapes={["petal"]} colors={["#F59A12", "#FFC83D", "#D8420F"]} />}

      <FilmScreen
        still={scene}
        film={sceneFilm}
        start={revealed}
        alt="Two Kandyan dancers on either side of a great drum"
        inPicture={
          <motion.div className="wd-face" initial={false} animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }} transition={{ duration: 1, delay: revealed ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] }}>
            {coupleMainImage
              ? <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} />
              : <span className="font-t-heading">{initialOf(w.bride_name, "A")} &amp; {initialOf(w.groom_name, "B")}</span>}
          </motion.div>
        }
      >
        <motion.div className="wd-hero" variants={{ visible: { transition: { staggerChildren: 0.16, delayChildren: 0.4 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <motion.p variants={rise} className="wd-hero__small">With joy we invite you to the wedding of</motion.p>
          <motion.h1 variants={rise} className="wd-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name}<span>&amp;</span>{w.groom_name}
          </motion.h1>
          <motion.div variants={rise} className="wd-hero__actions">
            <HeroActions showFindTable={tableEnabled} primaryClassName="wd-btn-gold" secondaryClassName="wd-btn-line" />
          </motion.div>
        </motion.div>
      </FilmScreen>

      <main>
        <section className="wd-section">
          <Title small="Ayubowan">{guest?.guest_name || "Our Beloved Guest"}</Title>
          <Reveal animation="fadeIn"><p className="wd-words">The drums are calling our family and friends together. Come and dance, eat and laugh with us as we begin our life as one.</p></Reveal>
        </section>

        {day && (
          <section className="wd-section wd-section--red">
            <Title small="Listen for the beat">Our Wedding Day</Title>
            <DrumReveal day={day} />
            <Reveal>
              <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} boxClassName="wd-count__box" numberClassName="font-t-heading lining-nums" labelClassName="wd-count__label" separatorClassName="hidden" />
              <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn wd-btn-gold mt-8"><Calendar size={15} /> Add to Calendar</a>
            </Reveal>
          </section>
        )}

        {photos.length > 0 && (
          <section className="wd-section wd-section--full">
            <Title small="Our perahera of memories">Moments Together</Title>
            <ParadeGallery images={photos} />
          </section>
        )}

        {ceremonyEvents.length > 0 && (
          <section className="wd-section wd-section--sun">
            <Title small="Ceremony details">The Celebration</Title>
            {ceremonyEvents.map((event, i) => (
              <Reveal key={`${event.label}-${i}`} delay={i * 0.08}>
                <article className="wd-barrel">
                  <h3 className="font-t-heading">{event.label}</h3>
                  <p><Clock size={16} /> {formatTime12(event.start_time)}{event.end_time && ` to ${formatTime12(event.end_time)}`}</p>
                  {event.poruwa_time && <p className="wd-barrel__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
                  <p><Calendar size={16} /> {formatLongDate(event.date)}</p>
                  <p><MapPin size={16} /> {event.venue}</p>
                  {event.google_maps_link && <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn wd-btn-gold mt-4"><MapPin size={15} /> View on Map</a>}
                </article>
              </Reveal>
            ))}
          </section>
        )}

        {parents.length > 0 && (
          <section className="wd-section">
            <Title small="With the blessings of">Our Families</Title>
            <div className="wd-parents">
              {parents.map(([side, names]) => (
                <Reveal key={side}>
                  <p className="col-eyebrow">{side}</p>
                  <p className="font-t-heading">{names}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {tableEnabled && (
          <section className="wd-section">
            <Reveal><YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="wd-place" subTextClassName="col-soft" accentClassName="col-accent" /></Reveal>
          </section>
        )}

        <section id="rsvp" className="col-section wd-section wd-section--sun">
          <Reveal animation="fadeIn">
            <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="col-accent" subTextClassName="col-soft" modalClassName="col-modal" modalTextClassName="" />
          </Reveal>
        </section>

        {contacts.length > 0 && <section className="wd-section"><Title small="Get in touch">Any Questions?</Title><Contacts numbers={contacts} /></section>}
      </main>

      <footer className="wd-footer">
        <p className="wd-small">With love and gratitude</p>
        <p className="wd-title font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
        <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="mt-5 px-4" />
        <div className="wd-march" aria-hidden="true"><div>{[0, 1].map((i) => <img key={i} src={procession} alt="" width={1600} height={643} loading="lazy" />)}</div></div>
        <Credit />
      </footer>
    </div>
  );
}
