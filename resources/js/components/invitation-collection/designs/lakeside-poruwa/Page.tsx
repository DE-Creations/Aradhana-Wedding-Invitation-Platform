import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
import { DriftGallery } from "./DriftGallery";
import { PetalReveal } from "./PetalReveal";
import branch from "./art/branch.webp";
import lake from "./art/lake.webp";
import paper from "./art/paper.webp";
import poruwa from "./art/poruwa.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";
import table from "./art/table.webp";

const rise = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } },
};

const Lotus = () => (
  <svg viewBox="0 0 120 24" className="lp-lotus" aria-hidden="true">
    <path d="M0 14 H42 M78 14 H120" stroke="currentColor" strokeWidth="0.8" />
    <path d="M60 3 C64 8 64 14 60 19 C56 14 56 8 60 3 Z M52 7 C58 9 60 14 60 19 C54 18 51 13 52 7 Z M68 7 C62 9 60 14 60 19 C66 18 69 13 68 7 Z M45 13 C51 12 57 14 60 19 C54 21 48 19 45 13 Z M75 13 C69 12 63 14 60 19 C66 21 72 19 75 13 Z" fill="currentColor" />
  </svg>
);

const Title = ({ small, children }: { small: string; children: ReactNode }) => (
  <Reveal>
    <p className="lp-script">{small}</p>
    <h2 className="lp-title font-t-heading">{children}</h2>
    <Lotus />
  </Reveal>
);

/** One stop of the day: the line grows down to it as the guest scrolls. */
function Stop({ event }: { event: CeremonyEvent }) {
  return (
    <li className="lp-stop">
      <motion.span className="lp-stop__line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.9 }} />
      <Reveal className="lp-stop__body">
        <h3 className="font-t-heading">{event.label}</h3>
        <p className="lp-stop__time font-t-heading">{formatTime12(event.start_time)}{event.end_time && <small> to {formatTime12(event.end_time)}</small>}</p>
        {event.poruwa_time && <p className="lp-stop__poruwa">Poruwa ceremony at {formatTime12(event.poruwa_time)}</p>}
        <p className="col-soft">{formatLongDate(event.date)}</p>
        <p className="lp-stop__venue">{event.venue}</p>
        {event.google_maps_link && (
          <a href={event.google_maps_link} target="_blank" rel="noopener noreferrer" className="col-btn mt-4"><MapPin size={15} /> View on Map</a>
        )}
      </Reveal>
    </li>
  );
}

/** Lakeside Poruwa: a painted scene in place of the couple's photo, which opens the gallery instead. */
export function LakesidePage({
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

  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const sink = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "9%"]);

  return (
    <div className="col-root lp-root font-t-body" style={{ "--lp-paper": `url("${paper}")` } as CSSProperties}>
      {revealed && <Ambience shapes={["petal", "blossom", "petal"]} colors={["#F1B8BE", "#FFFDF6", "#E79AA6"]} />}

      <header ref={hero} className="lp-hero">
        <motion.div className="lp-hero__text" variants={{ visible: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } }} initial="hidden" animate={revealed ? "visible" : "hidden"}>
          <motion.p variants={rise} className="col-eyebrow">Together with their families</motion.p>
          <motion.h1 variants={rise} className="lp-names font-t-heading" style={heroNameStyle(w.bride_name, w.groom_name)}>
            {w.bride_name}<span>&amp;</span>{w.groom_name}
          </motion.h1>
          <motion.p variants={rise} className="col-soft lp-hero__line">invite you to celebrate their wedding</motion.p>
        </motion.div>
        <motion.div className="lp-scene" style={{ y: sink }}>
          <motion.div initial={false} animate={{ scale: revealed || reduced ? 1 : 1.07, opacity: revealed ? 1 : 0.4 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}>
            <img src={scene} alt="A painted bride and groom on a flower-covered poruwa beside a misty lake" width={1080} height={1910} {...{ fetchpriority: "high" }} />
            <SceneFilm film={sceneFilm} start={revealed} />
          </motion.div>
        </motion.div>
        <motion.div className="lp-hero__actions" initial={{ opacity: 0 }} animate={{ opacity: revealed ? 1 : 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
          <HeroActions showFindTable={tableEnabled} primaryClassName="col-btn-fill" secondaryClassName="col-btn-line" />
        </motion.div>
      </header>

      <main>
        <section className="lp-section lp-section--branch">
          <img src={branch} alt="" className="lp-branch" loading="lazy" />
          <Title small="Dear">{guest?.guest_name || "Beloved Guest"}</Title>
          <Reveal animation="fadeIn">
            <p className="col-soft lp-words">Your love and blessings mean the world to us. We would be honoured to have you beside us on our special day.</p>
          </Reveal>
        </section>

        {day && !Number.isNaN(day.getTime()) && (
          <section className="lp-section">
            <Title small="Beneath the petals">Our Wedding Day</Title>
            <Reveal animation="fadeIn">
              <PetalReveal>
                <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
                <strong className="font-t-heading">{day.getDate()}</strong>
                <span>{day.toLocaleDateString("en-US", { month: "long" })}</span>
                <span>{day.getFullYear()}</span>
              </PetalReveal>
            </Reveal>
            <Reveal className="lp-count">
              <CountdownTimer targetDate={`${first.date}T${first.start_time || "00:00"}`} boxClassName="lp-count__box" numberClassName="font-t-heading lining-nums" labelClassName="col-soft" separatorClassName="hidden" />
              <a href={buildGoogleCalendarUrl(w, first)} target="_blank" rel="noopener noreferrer" className="col-btn mt-8"><Calendar size={15} /> Add to Calendar</a>
            </Reveal>
          </section>
        )}

        {parents.length > 0 && (
          <section className="lp-section">
            <Title small="With the blessings of">Our Families</Title>
            <div className="lp-parents">
              {parents.map(([side, names]) => (
                <Reveal key={side}>
                  <p className="col-eyebrow">{side}</p>
                  <p className="font-t-heading lp-parents__names">{names}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {ceremonyEvents.length > 0 && (
          <section className="lp-section">
            <Title small="Join us for">The Celebration</Title>
            <Reveal animation="scaleIn"><img src={poruwa} alt="" className="lp-art" width={800} height={588} loading="lazy" /></Reveal>
            <ol className="lp-day">{ceremonyEvents.map((event, i) => <Stop key={`${event.label}-${i}`} event={event} />)}</ol>
          </section>
        )}

        {tableEnabled && (
          <section className="lp-section">
            <Reveal animation="scaleIn"><img src={table} alt="" className="lp-art lp-art--table" width={800} height={637} loading="lazy" /></Reveal>
            <Reveal>
              <YourTableSection tableInfo={tableInfo} eyebrowClassName="col-accent" headingFontClassName="font-t-heading" cardClassName="lp-place" subTextClassName="col-soft" accentClassName="col-accent" />
            </Reveal>
          </section>
        )}

        {photos.length > 0 && (
          <section className="lp-section lp-section--wide">
            <Title small="Moments we treasure">Our Story in Pictures</Title>
            <Reveal animation="fadeIn"><DriftGallery images={photos} /></Reveal>
          </section>
        )}

        <section id="rsvp" className="col-section lp-section">
          <Reveal animation="fadeIn">
            <RsvpSection eventToken={eventToken} guest={guest} rsvpDeadline={w.rsvp_deadline} headingFont="font-t-heading" ctaClassName="col-btn-fill" accentClassName="lp-rose" subTextClassName="col-soft" modalClassName="col-modal" modalTextClassName="" />
          </Reveal>
        </section>

        {contacts.length > 0 && (
          <section className="lp-section">
            <Title small="Get in touch">Any Questions?</Title>
            <Reveal className="flex flex-wrap justify-center gap-3">
              {contacts.map((number) => <a key={number} href={`tel:${number}`} className="col-btn col-btn--line"><Phone size={15} /> {number}</a>)}
            </Reveal>
          </section>
        )}
      </main>

      <footer className="lp-footer">
        <Reveal animation="fadeIn">
          <p className="lp-script">With love and gratitude</p>
          <p className="lp-title font-t-heading">{w.bride_name} &amp; {w.groom_name}</p>
          <Lotus />
          <FooterQuickLinks showTable={tableEnabled} buttonClassName="col-btn-line" className="px-4" />
        </Reveal>
        <img src={lake} alt="" loading="lazy" width={1200} height={262} className="lp-lake" />
        <div className="lp-credit">
          <p>&copy; {new Date().getFullYear()} <a href="https://www.aradhana.vip" target="_blank" rel="noopener noreferrer">Aradhana</a>. All rights reserved.</p>
          <p>Designed &amp; developed by <a href="https://www.decreations.lk" target="_blank" rel="noopener noreferrer">DE Creations</a></p>
        </div>
      </footer>
    </div>
  );
}
