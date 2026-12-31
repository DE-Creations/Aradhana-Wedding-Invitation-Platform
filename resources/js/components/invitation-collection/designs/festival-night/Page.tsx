import type { ReactNode } from "react";
import { formatLongDate } from "../../../invitation-v4/lineup";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { WindowGallery } from "./WindowGallery";
import closing from "./art/closing.webp";
import sceneFilm from "./art/scene.mp4";
import scene from "./art/scene.webp";

/** A frame of small festival bulbs that light up in turn. */
const Bulbs = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`fn-bulbs ${className}`}><div>{children}</div></div>;

/** Festival Night: the great tusker of the perahera under a midnight sky full of small lights. */
export function NightPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  return (
    <div className="col-root fn-root font-t-body">
      {revealed && <Ambience shapes={["star"]} colors={["#FFE9B8", "#F1C868", "#FFFFFF"]} />}
      <FilmScreen still={scene} film={sceneFilm} start={revealed} alt="A tusker in lights walks in the perahera past the temple wall">
        <Hero revealed={revealed}>
          <HeroItem className="fb-eyebrow">Come and celebrate with us</HeroItem>
          <Names wedding={w} stacked />
          {day && <HeroItem className="fb-date">{formatLongDate(first.date)}</HeroItem>}
          <HeroButtons table={tableEnabled} secondary="fn-btn-line" />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="A night to remember awaits">
          The lamps are lit and the drums are near. Walk with us in our own small perahera, from two homes to one, on the happiest night of our lives.
        </Greeting>

        {coupleMainImage && (
          <Section>
            <Reveal animation="scaleIn"><Bulbs className="is-arch"><img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" /></Bulbs></Reveal>
          </Section>
        )}

        {day && (
          <Section>
            <Title small="Mark the day">Our Wedding Day</Title>
            <Reveal animation="scaleIn">
              <Bulbs className="fn-sign">
                <p>{day.toLocaleDateString("en-US", { weekday: "long" })}</p>
                <strong className="font-t-heading">{day.getDate()}</strong>
                <p className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
              </Bulbs>
            </Reveal>
            <Reveal><Countdown first={first} /><AddToCalendar wedding={w} first={first} /></Reveal>
          </Section>
        )}

        {ceremonyEvents.length > 0 && (
          <Section className="fb-section--wide fn-crimson">
            <Title small="Ceremony details">The Celebration</Title>
            <Events events={ceremonyEvents} />
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section>
            <Title small="Tap a lamp to light it">Windows of Our Story</Title>
            <WindowGallery images={coupleGalleryImages} />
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
