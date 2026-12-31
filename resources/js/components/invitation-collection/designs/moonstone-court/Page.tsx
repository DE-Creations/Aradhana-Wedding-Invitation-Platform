import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { PathGallery } from "./PathGallery";
import { StepsReveal } from "./StepsReveal";
import moonstone from "./art/moonstone.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Moonstone Court: the carved entrance of an old Sri Lankan court in the evening sun. */
export function StonePage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root mc-root font-t-body">
      {revealed && <Ambience shapes={["petal"]} colors={["#F2A7A0", "#F7D9C4"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="Steps behind a carved moonstone lead to a sunlit doorway">
        <Hero revealed={revealed} className="mc-hero">
          <Names wedding={w} />
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="Our door is open to you">
          Every new home begins at a doorstep. As we step into ours together, please walk beside us and fill our court with your happiness.
        </Greeting>

        {day && (
          <Section>
            <Title small="Step by step to">Our Wedding Day</Title>
            <StepsReveal day={day} moonstone={moonstone} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {coupleMainImage && (
          <Section className="fb-section--wide mc-court">
            <Reveal animation="scaleIn">
              <figure className="mc-guardstone">
                <img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" />
              </figure>
              {day && <p className="mc-carved font-t-heading">{formatLongDate(first.date)}</p>}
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
          <Section>
            <Title small="The path that brought us here">Our Journey</Title>
            <PathGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<img src={moonstone} alt="" width={1100} height={605} loading="lazy" className="mc-last" />} />
    </div>
  );
}
