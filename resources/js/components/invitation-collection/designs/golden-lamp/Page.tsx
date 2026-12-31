import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { StackGallery } from "./StackGallery";
import { ThreeLamps } from "./ThreeLamps";
import closing from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** Golden Lamp: the tall brass lamp of the wedding, lit between curtains of jasmine. */
export function LampPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root gl-root font-t-body">
      {revealed && <Ambience shapes={["star", "petal"]} colors={["#FFD36B", "#D9364A", "#FFF1D0"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A tall brass oil lamp burns between strings of jasmine">
        <Hero revealed={revealed} className="gl-hero">
          <HeroItem className="fb-eyebrow">The wedding of</HeroItem>
          <Names wedding={w} />
          <HeroButtons table={tableEnabled} secondary="gl-btn-line" />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="With light in our hearts, we invite">
          Before every good beginning we light a lamp. We will light ours together on this day, and we hope its first glow will fall on your face too.
        </Greeting>

        {day && (
          <Section className="gl-dark">
            <Title small="Light the lamps to see">Our Wedding Day</Title>
            <ThreeLamps day={day} />
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section>
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {coupleMainImage && (
          <Section>
            <Reveal animation="scaleIn"><div className="gl-flame"><img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" /></div></Reveal>
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section>
            <Title small="In the glow of">Our Best Days</Title>
            <StackGallery images={coupleGalleryImages} />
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
