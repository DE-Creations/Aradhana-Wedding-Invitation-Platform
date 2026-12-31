import { motion } from "framer-motion";
import { initialOf } from "@/lib/scripts";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { StringGallery } from "./StringGallery";
import closing from "./art/closing.webp";
import over from "./art/over.webp";
import scene from "./art/scene.webp";

/** Araliya Garden: a wreath of temple flowers around the couple, on sunlit paper. */
export function AraliyaPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root ag-root font-t-body">
      {revealed && <Ambience shapes={["blossom", "petal"]} colors={["#FFFFFF", "#F9D672"]} />}
      <FilmScreen
        still={scene}
        start={revealed}
        alt="A wreath of white and yellow temple flowers"
        inPicture={
          <>
            <motion.div className="fb-inset ag-photo" initial={false} animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.92 }} transition={{ duration: 1.8, delay: revealed ? 0.3 : 0 }}>
              {coupleMainImage ? <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} /> : <span className="font-t-heading">{initialOf(w.bride_name, "A")} &amp; {initialOf(w.groom_name, "B")}</span>}
            </motion.div>
            {/* The part of the painting that lies over the photo */}
            <img src={over} alt="" className="ag-over" />
          </>
        }
      >
        <Hero revealed={revealed} className="is-low ag-hero">
          <div className="fb-low">
            <Names wedding={w} />
            <HeroItem className="ag-line">are getting married</HeroItem>
          </div>
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="Under the araliya tree, we invite">
          White flowers, warm sunshine and everyone we love in one garden. That is the day we have dreamed of, and you belong in it.
        </Greeting>

        {day && (
          <Section>
            <Reveal animation="scaleIn">
              <div className="ag-date">
                <p>{day.toLocaleDateString("en-US", { month: "long" })}</p>
                <div className="font-t-heading">
                  <span>{day.toLocaleDateString("en-US", { weekday: "short" })}</span>
                  <strong>{day.getDate()}</strong>
                  <span>{day.getFullYear()}</span>
                </div>
                <p className="sr-only">{formatLongDate(first.date)}</p>
              </div>
            </Reveal>
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section className="fb-section--bleed ag-garden">
            <Title small="Hung up with love">Our Happy Days</Title>
            <StringGallery images={coupleGalleryImages} />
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
