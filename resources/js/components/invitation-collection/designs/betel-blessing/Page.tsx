import { motion } from "framer-motion";
import { initialOf, visualLength } from "@/lib/scripts";
import { Reveal } from "../../../invitation/Reveal";
import { Ambience } from "../../Ambience";
import { AddToCalendar, Closing, Countdown, Events, Families, Greeting, Hero, HeroButtons, HeroItem, Names, Questions, Reply, Section, TableBlock, Title } from "../../film/blocks";
import { FilmScreen, weddingFacts, type PageProps } from "../../film/parts";
import { LeafDate } from "./LeafDate";
import { PileGallery } from "./PileGallery";
import leaf from "./art/leaf.webp";
import scene from "./art/scene.webp";

/** Betel Blessing: a ring of betel leaves on a brass tray, offered to every guest. */
export function BetelPage(props: PageProps) {
  const { revealed, wedding: w, guest, coupleMainImage, coupleGalleryImages = [], ceremonyEvents = [], tableInfo } = props;
  const { first, day, tableEnabled, contacts, parents } = weddingFacts(props);

  const initials = [initialOf(w.bride_name, "A"), initialOf(w.groom_name, "B")];
  // Letters of some scripts are much wider and must still fit inside the jasmine ring.
  const fit = Math.min(1, 2.4 / visualLength(initials.join("")));

  return (
    <div className="col-root bb-root font-t-body">
      {revealed && <Ambience shapes={["blossom"]} colors={["#FFFFFF", "#FFF3C4"]} />}
      <FilmScreen
        still={scene}
        start={revealed}
        alt="Fresh betel leaves in a ring on a brass tray"
        inPicture={
          <motion.p className="bb-initials font-t-heading" style={{ "--fit": fit } as React.CSSProperties} initial={false} animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.7 }} transition={{ duration: 1.4, delay: revealed ? 0.3 : 0 }}>
            {initials[0]}<span>&amp;</span>{initials[1]}
          </motion.p>
        }
      >
        <Hero revealed={revealed} className="is-low bb-hero">
          <div className="fb-low">
            <HeroItem className="fb-eyebrow">With folded hands</HeroItem>
            <Names wedding={w} stacked />
          </div>
          <HeroButtons table={tableEnabled} />
        </Hero>
      </FilmScreen>

      <main>
        <Greeting guest={guest} small="With respect and love, we invite">
          In our homes, a sheaf of betel says what words cannot. Please accept this one from us, and bless our marriage with your presence.
        </Greeting>

        {day && (
          <Section className="fb-section--wide bb-cloth">
            <Title small="Written on a leaf">Our Wedding Day</Title>
            <LeafDate day={day} />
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
          <Section className="bb-portrait">
            <Reveal animation="scaleIn"><div className="bb-heart" style={{ "--leaf": `url(${leaf})` } as React.CSSProperties}><img src={coupleMainImage} alt={`${w.bride_name} and ${w.groom_name}`} loading="lazy" /></div></Reveal>
          </Section>
        )}

        {coupleGalleryImages.length > 0 && (
          <Section>
            <Title small="From our album">Little Memories</Title>
            <PileGallery images={coupleGalleryImages} />
          </Section>
        )}

        {parents.length > 0 && <Section><Title small="With the blessings of">Our Families</Title><Families parents={parents} /></Section>}
        {tableEnabled && <TableBlock tableInfo={tableInfo} />}
        <Reply {...props} />
        <Questions numbers={contacts} />
      </main>
      <Closing wedding={w} table={tableEnabled} art={<div className="bb-fan">{[-52, -26, 0, 26, 52].map((turn) => <img key={turn} src={leaf} alt="" width={640} height={679} loading="lazy" style={{ rotate: `${turn}deg` }} />)}</div>} />
    </div>
  );
}
