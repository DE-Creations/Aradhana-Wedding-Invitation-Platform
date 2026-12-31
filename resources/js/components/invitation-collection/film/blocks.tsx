import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { heroNameStyle } from "@/lib/scripts";
import { formatTime12, type CeremonyEvent } from "../../invitation/animated/types";
import { CountdownTimer } from "../../invitation/CountdownTimer";
import { FooterQuickLinks } from "../../invitation/FooterQuickLinks";
import { HeroActions } from "../../invitation/HeroActions";
import { Reveal } from "../../invitation/Reveal";
import { RsvpSection } from "../../invitation/RsvpModal";
import { YourTableSection } from "../../invitation/YourTableSection";
import { formatLongDate } from "../../invitation-v4/lineup";
import { Contacts, Credit, type PageProps } from "./parts";
import "./blocks.css";

/** The parts every painted design has. Colours come from the page's --col-* variables, the rest from its own CSS. */

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } },
};

/** Lets its HeroItems rise one after another once the cover is gone. */
export const Hero = ({ revealed, className = "", children }: { revealed: boolean; className?: string; children: ReactNode }) => (
  <motion.div className={`fb-hero ${className}`} variants={{ visible: { transition: { staggerChildren: 0.16, delayChildren: 0.4 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
    {children}
  </motion.div>
);

export const HeroItem = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <motion.div variants={rise} className={className}>{children}</motion.div>
);

/** The couple's names. "stacked" puts each name on its own line. */
export const Names = ({ wedding: w, stacked = false }: Pick<PageProps, "wedding"> & { stacked?: boolean }) => (
  <motion.h1 variants={rise} className={`fb-names font-t-heading ${stacked ? "is-stacked" : ""}`} style={heroNameStyle(w.bride_name, w.groom_name)}>
    {w.bride_name} <span>&amp;</span> {w.groom_name}
  </motion.h1>
);

export const HeroButtons = ({ table, primary = "col-btn-fill", secondary = "col-btn-line" }: { table: boolean; primary?: string; secondary?: string }) => (
  <motion.div variants={rise} className="fb-actions">
    <HeroActions showFindTable={table} primaryClassName={primary} secondaryClassName={secondary} />
  </motion.div>
);

export const Section = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <section className={`fb-section ${className}`}>{children}</section>
);

export const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <p className="fb-small">{small}</p>
    <h2 className="fb-title font-t-heading">{children}</h2>
  </Reveal>
);

export const Greeting = ({ guest, small, children, className }: Pick<PageProps, "guest"> & { small: string; children: ReactNode; className?: string }) => (
  <Section className={className}>
    <Title small={small}>{guest?.guest_name || "Our Beloved Guest"}</Title>
    <Reveal animation="fadeIn"><p className="fb-words">{children}</p></Reveal>
  </Section>
);

export const Countdown = ({ first }: { first: CeremonyEvent }) => (
  <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} className="fb-count" boxClassName="fb-count__box" numberClassName="font-t-heading lining-nums" labelClassName="fb-count__label" separatorClassName="hidden" />
);

export const AddToCalendar = ({ wedding, first }: Pick<PageProps, "wedding"> & { first: CeremonyEvent }) => (
  <a href={buildGoogleCalendarUrl(wedding, first)} target="_blank" rel="noopener noreferrer" className="col-btn fb-calendar"><Calendar size={15} /> Add to Calendar</a>
);

/** One card for each event: name, times, date, place and the map button. */
export const Events = ({ events, className = "" }: { events: CeremonyEvent[]; className?: string }) => (
  <div className={`fb-events ${className}`}>
    {events.map((event, i) => (
      <Reveal key={`${event.label}-${i}`} delay={i * 0.08}>
        <article className="fb-event">
          <h3 className="font-t-heading">{event.label}</h3>
          <p className="fb-event__time font-t-heading">{formatTime12(event.start_time)}{event.end_time && ` to ${formatTime12(event.end_time)}`}</p>
          {event.poruwa_time && <p className="fb-event__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
          <p className="col-soft">{formatLongDate(event.date)}</p>
          <p className="font-semibold">{event.venue}</p>
          {event.google_maps_link && <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-4"><MapPin size={15} /> View on Map</a>}
        </article>
      </Reveal>
    ))}
  </div>
);

export const Families = ({ parents }: { parents: (readonly [string, string | null | undefined])[] }) => (
  <div className="fb-parents">
    {parents.map(([side, names]) => (
      <Reveal key={side}>
        <p className="col-eyebrow">{side}</p>
        <p className="font-t-heading">{names}</p>
      </Reveal>
    ))}
  </div>
);

export const TableBlock = ({ tableInfo }: Pick<PageProps, "tableInfo">) => (
  <Section>
    <Reveal>
      <YourTableSection tableInfo={tableInfo ?? null} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="fb-card" subTextClassName="col-soft" accentClassName="col-accent" />
    </Reveal>
  </Section>
);

/** `modal` names a class with light colours, for pages whose own colours are dark. */
export const Reply = ({ wedding, guest, eventToken, className = "", modal = "" }: PageProps & { className?: string; modal?: string }) => (
  <section id="rsvp" className={`col-section fb-section ${className}`}>
    <Reveal animation="fadeIn">
      <div className="fb-card fb-reply">
        <RsvpSection eventToken={eventToken} guest={guest ?? null} rsvpDeadline={wedding.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="col-accent" subTextClassName="col-soft" modalClassName={`col-modal ${modal}`} modalTextClassName="" />
      </div>
    </Reveal>
  </section>
);

export const Questions = ({ numbers }: { numbers: string[] }) =>
  numbers.length > 0 ? <Section><Title small="Get in touch">Any Questions?</Title><Contacts numbers={numbers} /></Section> : null;

/** Closing words over the design's last painting. */
export const Closing = ({ wedding: w, table, art, className = "" }: Pick<PageProps, "wedding"> & { table: boolean; art: ReactNode; className?: string }) => (
  <footer className={`fb-footer ${className}`}>
    <p className="fb-small">With love and gratitude</p>
    <p className="fb-title font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
    <FooterQuickLinks showTable={table} buttonClassName="col-btn-line" className="mt-5 px-4" />
    <div className="fb-footer__art" aria-hidden="true">{art}</div>
    <div className="fb-footer__credit"><Credit /></div>
  </footer>
);
