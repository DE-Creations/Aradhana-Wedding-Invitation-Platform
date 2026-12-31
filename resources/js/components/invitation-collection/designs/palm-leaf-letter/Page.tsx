import type { CSSProperties, ReactNode } from "react";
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
import { MonthLeaf } from "./MonthLeaf";
import { StripGallery } from "./StripGallery";
import cover from "./art/cover.webp";
import leaf from "./art/leaf.webp";
import scene from "./art/scene.webp";
import still from "./art/still.webp";

const SLATS = 5;
const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

/** One picture painted across five palm leaves, which slide into place from above and below. */
const LeafPhoto = ({ src, alt, shown }: { src: string; alt: string; shown: boolean }) => (
  <div className="pl-photo" role="img" aria-label={alt}>
    {Array.from({ length: SLATS }, (_, i) => (
      <motion.div
        key={i}
        initial={false}
        animate={shown ? { y: "0%", opacity: 1 } : { y: i % 2 ? "70%" : "-70%", opacity: 0 }}
        transition={{ duration: 1.2, delay: shown ? 0.15 + i * 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={src} alt="" style={{ left: `${-100 * i}%`, width: `${100 * SLATS}%` }} />
      </motion.div>
    ))}
  </div>
);

/** A page section written on its own leaf, threaded on the same two cords as the others. */
const Leaf = ({ small, title, children, className = "" }: { small?: string; title?: ReactNode; children?: ReactNode; className?: string }) => (
  <section className={`pl-leaf ${className}`}>
    <Reveal>
      {small && <p className="pl-small">{small}</p>}
      {title && <h2 className="pl-title font-t-heading">{title}</h2>}
      {children}
    </Reveal>
  </section>
);

/** Palm Leaf Letter: an old ola-leaf book in morning light, with the couple's own photo on its first leaves. */
export function PalmLeafPage(props: PageProps) {
  const { revealed, wedding: w, guest = null, eventToken, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo = null } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root pl-root font-t-body" style={{ "--pl-leaf": `url(${leaf})` } as CSSProperties}>
      {revealed && <Ambience shapes={["blossom", "petal"]} colors={["#FFFFFF", "#FFF0B8", "#8FA64A"]} />}

      <FilmScreen still={scene} start={revealed} alt="">
        <motion.div className="pl-hero" variants={{ visible: { transition: { staggerChildren: 0.14, delayChildren: 0.5 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <LeafPhoto src={coupleMainImage || still} alt={coupleMainImage ? `${w.bride_name} and ${w.groom_name}` : "A palm-leaf book, a lamp and wedding rings"} shown={revealed} />
          <motion.p variants={rise} className="pl-hero__small">Together with their families</motion.p>
          <motion.h1 variants={rise} className="pl-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name} <span>&amp;</span> {w.groom_name}
          </motion.h1>
          {day && <motion.p variants={rise} className="pl-hero__date">{formatLongDate(first.date)}</motion.p>}
          <motion.div variants={rise} className="pl-hero__actions">
            <HeroActions showFindTable={tableEnabled} primaryClassName="col-btn-fill" secondaryClassName="col-btn-line" />
          </motion.div>
        </motion.div>
      </FilmScreen>

      <main className="pl-book">
        <Reveal animation="scaleIn"><img src={cover} alt="" className="pl-cover-board" width={1100} height={276} loading="lazy" /></Reveal>

        <Leaf small="A letter for" title={guest?.guest_name || "Our Beloved Guest"}>
          <p className="pl-words">In the old days, good news was written on palm leaves and carried by hand to those who mattered most. This leaf is for you. Please come and share our happiness.</p>
        </Leaf>

        {day && (
          <Leaf small="Save the date" title="Our Wedding Day">
            <MonthLeaf day={day} />
            <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} className="pl-count" boxClassName="pl-count__box" numberClassName="font-t-heading lining-nums" labelClassName="col-soft" separatorClassName="hidden" />
            <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-6"><Calendar size={15} /> Add to Calendar</a>
          </Leaf>
        )}

        {ceremonyEvents.length > 0 && (
          <Leaf small="Ceremony details" title="The Celebration">
            <ol className="pl-events">
              {ceremonyEvents.map((event, i) => (
                <li key={`${event.label}-${i}`}>
                  <p className="pl-events__time font-t-heading">{formatTime12(event.start_time)}</p>
                  <div>
                    <h3 className="font-t-heading">{event.label}</h3>
                    {event.end_time && <p className="col-soft">until {formatTime12(event.end_time)}</p>}
                    {event.poruwa_time && <p className="pl-events__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
                    <p className="col-soft">{formatLongDate(event.date)}</p>
                    <p className="font-semibold">{event.venue}</p>
                    {event.google_maps_link && <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-3"><MapPin size={15} /> View on Map</a>}
                  </div>
                </li>
              ))}
            </ol>
          </Leaf>
        )}

        {parents.length > 0 && (
          <Leaf small="With the blessings of" title="Our Families">
            {parents.map(([side, names]) => (
              <div key={side} className="pl-parents">
                <p className="col-eyebrow">{side}</p>
                <p className="font-t-heading">{names}</p>
              </div>
            ))}
          </Leaf>
        )}

        {coupleGalleryImages.length > 0 && (
          <Leaf small="Leaves from our story" title="Our Moments" className="pl-leaf--wide">
            <StripGallery images={coupleGalleryImages} />
          </Leaf>
        )}

        {tableEnabled && (
          <Leaf>
            <YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="pl-place" subTextClassName="col-soft" accentClassName="col-accent" />
          </Leaf>
        )}

        <section id="rsvp" className="col-section pl-leaf">
          <Reveal animation="fadeIn">
            <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="col-accent" subTextClassName="col-soft" modalClassName="col-modal" modalTextClassName="" />
          </Reveal>
        </section>

        {contacts.length > 0 && <Leaf small="Get in touch" title="Any Questions?"><Contacts numbers={contacts} /></Leaf>}
      </main>

      <footer className="pl-footer">
        <img src={still} alt="" width={1200} height={679} loading="lazy" />
        <p className="pl-small">With love and gratitude</p>
        <p className="pl-title font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
        <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="mt-5 px-4" />
        <Credit />
      </footer>
    </div>
  );
}
