import { motion } from "framer-motion";
import { initialOf } from "@/lib/scripts";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { BrushReveal } from "./BrushReveal";
import { FragmentGallery } from "./FragmentGallery";
import closing from "./art/closing.webp";
import over from "./art/over.webp";
import scene from "./art/scene.webp";

/** Fresco Clouds: an ancient painted wall, with the couple as the newest picture on it. */
export function FrescoPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root fc-root font-t-body">
      {revealed && <Ambience shapes={["petal"]} colors={["#C96F4A", "#F7E3BC", "#A04A25"]} />}
      <FilmScreen
        still={scene}
        start={revealed}
        alt="Two crowned celestial women with lotus flowers among painted clouds"
        inPicture={
          <>
            <motion.div className="fb-inset fc-photo" initial={false} animate={{ opacity: revealed ? 1 : 0 }} transition={{ duration: 2, delay: revealed ? 0.4 : 0 }}>
              {coupleMainImage ? <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} /> : <span className="font-t-heading">{initialOf(w.bride_name, "A")} &amp; {initialOf(w.groom_name, "B")}</span>}
            </motion.div>
            {/* The part of the painting that lies over the photo */}
            <img src={over} alt="" className="fc-over" />
          </>
        }
      >
        <Hero revealed={revealed} className="is-low fc-hero">
          <div className="fb-low">
            <HeroItem className="fb-eyebrow">The wedding of</HeroItem>
            <Names wedding={w} />
            {day && <HeroItem className="fb-date">{formatLongDate(first.date)}</HeroItem>}
          </div>
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="A picture is not complete without">
          Some stories are painted to last for a thousand years. Ours begins with one happy day, and we would love you to be part of the picture.
        </Greeting>

        {coupleGalleryImages.length > 0 && (
          <Section className="fc-gallery">
            <Title small="Pieces of our story">Painted Moments</Title>
            <FragmentGallery images={coupleGalleryImages} />
          </Section>
        )}

        {day && (
          <Section>
            <Title small="Something is hidden here">Our Wedding Day</Title>
            <BrushReveal day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section>
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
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
