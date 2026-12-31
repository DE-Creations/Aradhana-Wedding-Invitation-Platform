import { motion } from "framer-motion";
import { initialOf } from "@/lib/scripts";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { LocketGallery } from "./LocketGallery";
import closing from "./art/closing.webp";
import scene from "./art/scene.webp";

/** Kandyan Jewel: the bride's gold and ruby pendant is a locket that keeps the couple's photo. */
export function JewelPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root kj-root font-t-body">
      {revealed && <Ambience shapes={["star"]} colors={["#C9942F", "#FFFFFF", "#E9B8A8"]} />}
      <FilmScreen
        still={scene}
        start={revealed}
        alt="A Kandyan pendant of gold, rubies and pearls on ivory silk"
        inPicture={
          <motion.div className="fb-inset kj-photo" initial={false} animate={{ opacity: revealed ? 1 : 0 }} transition={{ duration: 1.8, delay: revealed ? 0.3 : 0 }}>
            {coupleMainImage ? <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} /> : <span className="font-t-heading">{initialOf(w.bride_name, "A")} &amp; {initialOf(w.groom_name, "B")}</span>}
          </motion.div>
        }
      >
        <Hero revealed={revealed} className="is-low kj-hero">
          <div className="fb-low"><Names wedding={w} /></div>
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="Our most precious wish">
          Gold and rubies are for one day, but the people we love are our true treasure. We would be honoured to have you with us as we marry.
        </Greeting>

        {day && (
          <Section className="fb-section--wide kj-velvet">
            <Title small="Keep this day for us">Our Wedding Day</Title>
            <p className="kj-week">{day.toLocaleDateString("en-US", { weekday: "long" })}</p>
            <div className="kj-coins">
              {[[day.toLocaleDateString("en-US", { month: "short" }), "Month"], [String(day.getDate()), "Day"], [String(day.getFullYear()), "Year"]].map(([value, label], i) => (
                <Reveal key={label} delay={i * 0.2} animation="scaleIn"><p className="kj-coin"><strong className="font-t-heading">{value}</strong><span>{label}</span></p></Reveal>
              ))}
            </div>
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section>
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section className="fb-section--bleed">
            <Title small="Kept close to the heart">Our Treasures</Title>
            <LocketGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<img src={closing} alt="" width={1600} height={905} loading="lazy" />} />
    </div>
  );
}
