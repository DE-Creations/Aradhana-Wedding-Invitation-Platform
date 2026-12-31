import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { DoorPortrait } from "./DoorPortrait";
import { PageGallery } from "./PageGallery";
import { VeilReveal } from "./VeilReveal";
import closing from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Villa Garden: a modern Sinhala couple, white frock and suit, at the carved doors of an old villa. */
export function VillaPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root vg-root font-t-body">
      {revealed && <Ambience shapes={["blossom", "petal"]} colors={["#FFFFFF", "#FFFDF2"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A bride in a white frock and a groom in a suit in front of carved wooden doors">
        <Hero revealed={revealed} className="vg-hero">
          <Names wedding={w} stacked />
          {day && <HeroItem className="fb-date">{formatLongDate(first.date)}</HeroItem>}
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="Our doors are open for you">
          Fresh flowers, morning light and our favourite people. Please join us as we say yes to each other and to everything that comes after.
        </Greeting>

        {coupleMainImage && (
          <Section className="vg-portrait">
            <DoorPortrait src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} />
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section className="fb-section--wide vg-sage">
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {day && (
          <Section>
            <Title small="Behind the veil">Our Wedding Day</Title>
            <VeilReveal day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section className="fb-section--bleed">
            <Title small="Pages from our album">You &amp; Me</Title>
            <PageGallery images={coupleGalleryImages} />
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
