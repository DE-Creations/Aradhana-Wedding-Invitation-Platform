import { motion } from "framer-motion";
import { initialOf } from "@/lib/scripts";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { ShuttleReveal } from "./ShuttleReveal";
import { WovenGallery } from "./WovenGallery";
import scene from "./art/scene.webp";

const Band = () => <div className="hw-band" aria-hidden="true" />;

/** Heritage Weave: a Dumbara loom, with the couple's photo as the cloth that is being woven. */
export function WeavePage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root hw-root font-t-body">
      {revealed && <Ambience shapes={["heart", "petal"]} colors={["#A81F2A", "#D98B7E"]} />}
      <FilmScreen
        still={scene}
        start={revealed}
        alt="A carved Sri Lankan handloom"
        inPicture={
          <motion.div className="fb-inset hw-photo" initial={false} animate={revealed ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(100% 0% 0% 0%)" }} transition={{ duration: 2.4, delay: revealed ? 0.3 : 0, ease: "easeInOut" }}>
            {coupleMainImage ? <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} /> : <span className="font-t-heading">{initialOf(w.bride_name, "A")} &amp; {initialOf(w.groom_name, "B")}</span>}
          </motion.div>
        }
      >
        <Hero revealed={revealed} className="is-low hw-hero">
          <div className="fb-low">
            <Names wedding={w} />
            {day && <HeroItem className="fb-date">{formatLongDate(first.date)}</HeroItem>}
          </div>
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Band />
        <Greeting guest={guest} small="With threads of love, we invite">
          Two threads, two families, one cloth. We are weaving our lives together, and it would not be complete without you beside us.
        </Greeting>

        {day && (
          <Section className="fb-section--wide hw-red">
            <Title small="Watch the shuttle">Our Wedding Day</Title>
            <ShuttleReveal day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section>
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} className="hw-events" />
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section className="hw-gallery">
            <Title small="Woven with memories">Our Moments</Title>
            <WovenGallery images={coupleGalleryImages} />
          </Section>
        )}
        <Band />

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<><Band /><div className="hw-fringe" /></>} />
    </div>
  );
}
