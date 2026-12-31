import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { FloatGallery } from "./FloatGallery";
import { RippleReveal } from "./RippleReveal";
import closing from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Lotus Pond: a glowing pink lotus on deep teal water at dusk. */
export function PondPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root lp-root font-t-body">
      {revealed && <Ambience shapes={["star", "petal", "star"]} colors={["#FFE08A", "#F6B4C6", "#FFD36B"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A large pink lotus glows on a still pond">
        <Hero revealed={revealed}>
          <HeroItem className="fb-eyebrow">The wedding of</HeroItem>
          <Names wedding={w} stacked />
          <HeroButtons table={tableEnabled} secondary="lp-btn-line" />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="Quietly, happily, we invite">
          A lotus opens when its time has come. Ours has come too, and we wish to begin this new life with your love and your blessings around us.
        </Greeting>

        {day && (
          <Section>
            <Title small="Look into the water">Our Wedding Day</Title>
            <RippleReveal day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {coupleMainImage && (
          <Section>
            <Reveal animation="scaleIn">
              <figure className="lp-portrait">
                <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" />
                {day && <figcaption className="font-t-heading">{formatLongDate(first.date)}</figcaption>}
              </figure>
            </Reveal>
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
            <Title small="Drifting through">Our Memories</Title>
            <FloatGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} modal="fb-light" />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<img src={closing} alt="" width={1600} height={905} loading="lazy" />} />
    </div>
  );
}
