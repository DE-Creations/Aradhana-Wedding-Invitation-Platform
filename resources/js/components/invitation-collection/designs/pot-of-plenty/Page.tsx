import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { FlowerGallery } from "./FlowerGallery";
import garland from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Pot of Plenty: the punkalasa in full bloom on warm ivory. */
export function PotPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root pp-root font-t-body">
      {revealed && <Ambience shapes={["petal", "blossom", "petal"]} colors={["#F08A74", "#FFFFFF", "#F7A531"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A brass pot of plenty overflowing with lotus, coconut blossom and marigold">
        <Hero revealed={revealed} className="pp-hero">
          <HeroItem className="fb-eyebrow">Together with their families</HeroItem>
          <Names wedding={w} />
          {day && <HeroItem className="fb-date">{formatLongDate(first.date)}</HeroItem>}
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="With full hearts we invite">
          A full pot brings blessings to a new home. Ours is full of love, laughter and gratitude, and we would like to share it all with you.
        </Greeting>

        {coupleMainImage && (
          <Section className="pp-portrait">
            <Reveal animation="scaleIn"><div className="pp-bloom"><img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" /></div></Reveal>
          </Section>
        )}

        {day && (
          <Section className="fb-section--bleed pp-day">
            <img src={garland} alt="" width={1600} height={905} loading="lazy" className="pp-garland" />
            <Reveal className="pp-day__words">
              <p className="fb-small">We are getting married on</p>
              <p className="pp-day__week">{day.toLocaleDateString("en-US", { weekday: "long" })}</p>
              <p className="pp-day__date font-t-heading">{day.toLocaleDateString("en-US", { month: "long", day: "numeric" })}</p>
              <p className="pp-day__week">{day.getFullYear()}</p>
              <Countdown first={first} />
              <AddToCalendar wedding={w} first={first} />
            </Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section className="fb-section--wide pp-coral">
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section>
            <Title small="Our garden of memories">Moments in Bloom</Title>
            <FlowerGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<img src={scene} alt="" width={1080} height={1910} loading="lazy" className="pp-pot" />} />
    </div>
  );
}
