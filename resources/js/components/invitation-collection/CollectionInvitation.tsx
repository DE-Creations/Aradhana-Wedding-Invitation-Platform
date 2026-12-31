import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, MapPin, Phone } from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { heroNameStyle, initialOf } from "@/lib/scripts";
import { formatTime12, type CeremonyEvent, type GuestData, type TableInfo, type WeddingData } from "../invitation/animated/types";
import { CountdownTimer } from "../invitation/CountdownTimer";
import { FooterQuickLinks } from "../invitation/FooterQuickLinks";
import { GalleryCarousel } from "../invitation/GalleryCarousel";
import { HeroActions } from "../invitation/HeroActions";
import { Reveal } from "../invitation/Reveal";
import { RsvpSection } from "../invitation/RsvpModal";
import { YourTableSection } from "../invitation/YourTableSection";
import { formatLongDate } from "../invitation-v4/lineup";
import { Ambience } from "./Ambience";
import type { CollectionDesignSpec } from "./types";
import "./collection.css";

export interface CollectionInvitationProps {
  design: CollectionDesignSpec;
  /** False while the opening still covers the page; the hero animates in once it is true. */
  revealed: boolean;
  wedding: WeddingData;
  guest?: GuestData | null;
  eventToken?: string;
  coupleMainImage?: string | null;
  coupleGalleryImages?: string[];
  ceremonyEvents?: CeremonyEvent[];
  tableInfo?: TableInfo | null;
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const eventTime = (ev: CeremonyEvent) =>
  ev.end_time ? `${formatTime12(ev.start_time)} - ${formatTime12(ev.end_time)}` : `${formatTime12(ev.start_time)} onwards`;

function HeroDate({ date }: { date: string }) {
  const day = new Date(`${date}T00:00:00`);
  if (Number.isNaN(day.getTime())) return null;
  const part = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-US", options);
  return (
    <div className="col-date" aria-label={formatLongDate(date)}>
      <span>{part({ weekday: "long" })}</span>
      <strong className="font-t-heading">{day.getDate()}</strong>
      <span>{part({ month: "short", year: "numeric" })}</span>
    </div>
  );
}

function EventCard({ event, index }: { event: CeremonyEvent; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="col-card w-full max-w-md p-6">
      <h3 className="font-t-heading text-2xl">{event.label}</h3>
      <div className="col-soft mt-4 space-y-3 text-sm">
        <p className="flex items-start justify-center gap-2.5">
          <Calendar className="col-accent mt-0.5 h-4 w-4 shrink-0" /> {formatLongDate(event.date)}
        </p>
        <p className="flex items-start justify-center gap-2.5">
          <Clock className="col-accent mt-0.5 h-4 w-4 shrink-0" /> {eventTime(event)}
        </p>
        {event.poruwa_time && <p className="col-pill">Poruwa ceremony {formatTime12(event.poruwa_time)}</p>}
        <p className="flex items-start justify-center gap-2.5">
          <MapPin className="col-accent mt-0.5 h-4 w-4 shrink-0" /> {event.venue}
        </p>
      </div>
      {event.google_maps_link && (
        <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-5 w-full">
          <MapPin size={15} /> View on Map
        </a>
      )}
    </Reveal>
  );
}

/**
 * The page behind every collection design. The section order is fixed: hero, greeting, parents,
 * countdown, ceremony, table, gallery, RSVP, contact, footer. Designs change only the look.
 */
export function CollectionInvitation({
  design,
  revealed,
  wedding: w,
  guest = null,
  eventToken,
  coupleMainImage,
  coupleGalleryImages = [],
  ceremonyEvents = [],
  tableInfo = null,
}: CollectionInvitationProps) {
  const { palette: c, Frame, HeroDecor, Divider, Border } = design;
  const first = ceremonyEvents[0];
  const tableEnabled = !!tableInfo?.enabled;
  const contacts = [w.contact_number_1, w.contact_number_2].filter(Boolean) as string[];

  const ceremonyEnd = useRef<HTMLDivElement>(null);
  const ceremonyPassed = useInView(ceremonyEnd, { once: true });

  const style = {
    "--col-bg": c.bg,
    "--col-alt": c.alt,
    "--col-ink": c.ink,
    "--col-soft": c.soft,
    "--col-accent": c.accent,
    "--col-line": c.line,
    "--col-card": c.card,
    "--col-modal": c.modal,
    "--col-btn": c.button,
    "--col-btn-ink": c.buttonInk,
    ...design.vars,
  } as CSSProperties;

  // Every second visible section gets the alternate background, whichever sections are hidden.
  let shown = 0;
  const section = (content: ReactNode, id?: string) => {
    const alt = shown++ % 2 === 1;
    return (
      <section id={id} className={`col-section ${alt ? "col-section--alt" : ""}`}>
        {alt && Border && <div className="col-border col-border--top"><Border /></div>}
        <div className="col-inner">{content}</div>
        {alt && Border && <div className="col-border col-border--bottom"><Border /></div>}
      </section>
    );
  };
  const title = (eyebrow: string, heading: ReactNode) => (
    <Reveal>
      <p className="col-eyebrow">{eyebrow}</p>
      <h2 className="col-title font-t-heading">{heading}</h2>
      <Divider />
    </Reveal>
  );

  return (
    <div className={`col-root font-t-body ${design.className}`} style={style}>
      {revealed && <Ambience {...design.ambience} />}

      <header className="col-hero">
        {HeroDecor && <HeroDecor />}
        <motion.div
          className="col-hero__content"
          variants={{ visible: { transition: { staggerChildren: 0.13 } } }}
          initial="hidden"
          animate={revealed ? "visible" : "hidden"}
        >
          <motion.div variants={heroItem} className="col-hero__frame">
            <Frame photo={coupleMainImage} initials={`${initialOf(w.bride_name, "A")} & ${initialOf(w.groom_name, "B")}`} />
          </motion.div>
          <motion.p variants={heroItem} className="col-eyebrow mt-4">Together with their families</motion.p>
          <motion.h1 variants={heroItem} className="col-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name}
            <span className="col-amp">&amp;</span>
            {w.groom_name}
          </motion.h1>
          <motion.p variants={heroItem} className="col-soft mt-2 text-sm">invite you to celebrate their wedding</motion.p>
          <motion.div variants={heroItem} className="mt-5 w-full">
            <HeroActions showFindTable={tableEnabled} primaryClassName="col-btn-fill" secondaryClassName="col-btn-line" />
          </motion.div>
          {first && (
            <motion.div variants={heroItem} className="mt-5 w-full">
              <HeroDate date={first.date} />
              <p className="col-soft mt-2 text-sm">{first.venue}</p>
            </motion.div>
          )}
        </motion.div>
      </header>

      <main>
        {section(
          <>
            {title("Dear", guest?.guest_name || "Beloved Guest")}
            <Reveal animation="fadeIn">
              <p className="col-soft mx-auto max-w-md leading-relaxed">
                Your love and blessings mean the world to us. We would be honoured to have you beside us on our special day.
              </p>
            </Reveal>
          </>,
        )}

        {(w.bride_parents_names || w.groom_parents_names) &&
          section(
            <>
              {title("With the blessings of", "Our Families")}
              <div className="mt-2 flex flex-col items-center justify-center gap-7 md:flex-row md:items-start md:gap-14">
                {[
                  ["Parents of the Bride", w.bride_parents_names],
                  ["Parents of the Groom", w.groom_parents_names],
                ].map(([side, names]) =>
                  names ? (
                    <Reveal key={side} className="max-w-xs">
                      <p className="col-eyebrow">{side}</p>
                      <p className="font-t-heading mt-2 text-2xl leading-normal">{names}</p>
                    </Reveal>
                  ) : null,
                )}
              </div>
            </>,
          )}

        {first?.date &&
          section(
            <>
              {title("Counting down", "Until We Say I Do")}
              <Reveal animation="scaleIn">
                <CountdownTimer
                  targetDate={`${first.date}T${first.start_time || "00:00"}`}
                  boxClassName="col-card"
                  numberClassName="font-t-heading lining-nums"
                  labelClassName="col-soft"
                  separatorClassName="col-accent"
                />
                <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-8">
                  <Calendar size={15} /> Add to Calendar
                </a>
              </Reveal>
            </>,
          )}

        {ceremonyEvents.length > 0 &&
          section(
            <>
              {title("Ceremony details", "The Celebration")}
              <div className="mt-2 flex flex-wrap items-stretch justify-center gap-5">
                {ceremonyEvents.map((event, i) => (
                  <EventCard key={`${event.label}-${i}`} event={event} index={i} />
                ))}
              </div>
              <div ref={ceremonyEnd} aria-hidden="true" />
            </>,
          )}

        {tableEnabled &&
          section(
            <Reveal>
              <YourTableSection
                tableInfo={tableInfo}
                eyebrowClassName="col-accent"
                headingFontClassName="font-t-heading"
                cardClassName="col-card"
                subTextClassName="col-soft"
                accentClassName="col-accent"
              />
            </Reveal>,
          )}

        {coupleGalleryImages.length > 0 &&
          section(
            <>
              {title("Our moments", "A Glimpse of Our Journey")}
              <Reveal>
                <GalleryCarousel
                  images={coupleGalleryImages}
                  stageClassName="col-gallery"
                  arrowClassName="col-btn-fill"
                  dotActiveClassName="w-5 bg-[var(--col-accent)]"
                  dotClassName="w-2 bg-[var(--col-line)]"
                  autoplayTrigger={first ? ceremonyPassed : undefined}
                />
              </Reveal>
            </>,
          )}

        {section(
          <Reveal animation="fadeIn">
            <RsvpSection
              eventToken={eventToken}
              guest={guest}
              rsvpDeadline={w.rsvp_deadline}
              headingFont="font-t-heading"
              ctaClassName="col-btn-fill"
              accentClassName="col-accent"
              subTextClassName="col-soft"
              modalClassName="col-modal"
              modalTextClassName=""
            />
          </Reveal>,
          "rsvp",
        )}

        {contacts.length > 0 &&
          section(
            <>
              {title("Get in touch", "Any Questions?")}
              <Reveal className="flex flex-wrap justify-center gap-3">
                {contacts.map((number) => (
                  <a key={number} href={`tel:${number}`} className="col-btn col-btn--line">
                    <Phone size={15} /> {number}
                  </a>
                ))}
              </Reveal>
            </>,
          )}
      </main>

      <footer className="col-section col-footer">
        <Reveal animation="fadeIn" className="col-inner">
          <h2 className="col-title font-t-heading">Thank You</h2>
          <p className="col-soft mt-2">With love and gratitude</p>
          <p className="font-t-heading mt-3 text-2xl">{w.bride_name} &amp; {w.groom_name}</p>
          <Divider />
          <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" />
          <p className="col-soft mt-8 text-xs">
            &copy; {new Date().getFullYear()}{" "}
            <a href="https://www.aradhana.vip" target="_blank" rel="noopener noreferrer" className="col-accent underline underline-offset-2">Aradhana</a>
            . All rights reserved.
          </p>
          <p className="col-soft mt-1 text-xs">
            Designed &amp; developed by{" "}
            <a href="https://www.decreations.lk" target="_blank" rel="noopener noreferrer" className="col-accent underline underline-offset-2">DE Creations</a>
          </p>
        </Reveal>
      </footer>
    </div>
  );
}
