import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { FireworksReveal } from "./FireworksReveal";
import { StoryGallery } from "./StoryGallery";
import closing from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Twilight Lake: a modern Sinhala couple, navy suit and Kandyan osariya, on a lantern-lit terrace by the water. */
export function TwilightPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root tl-root font-t-body">
      {revealed && <Ambience shapes={["star"]} colors={["#FFE6B0", "#FFFFFF"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A groom in a navy suit and a bride in a white and gold Kandyan sari under a flower arch by a lake">
        <Hero revealed={revealed}>
          <HeroItem className="fb-eyebrow">We are getting married</HeroItem>
          <Names wedding={w} stacked />
          <HeroButtons table={tableEnabled} secondary="tl-btn-line" />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="An evening of love awaits">
          As the sun goes down over the lake, a new life begins for us. Come and share the lights, the laughter and the first dance of our forever.
        </Greeting>

        {day && (
          <Section>
            <Title small="Look up to the sky">Our Wedding Day</Title>
            <FireworksReveal day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {coupleMainImage && (
          <Section className="fb-section--bleed tl-cinema">
            <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" />
            {day && <Reveal className="tl-cinema__line font-t-heading">{formatLongDate(first.date)}</Reveal>}
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section>
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section>
            <Title small="Tap through">Our Story</Title>
            <StoryGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} modal="fb-light tl-light" />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<img src={closing} alt="" width={1600} height={905} loading="lazy" />} />
    </div>
  );
}
