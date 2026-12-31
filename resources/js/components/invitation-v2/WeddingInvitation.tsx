import { AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

import { RoseBloomReveal } from '@/components/invitation/openings/RoseBloomReveal';
import { FloatingPetals } from '@/components/invitation/FloatingPetals';
import { MusicControl, type MusicControlHandle } from '@/components/invitation/MusicControl';
import { useSmoothScroll } from '@/components/invitation/hooks/useSmoothScroll';
import { typographyStyle } from '@/lib/typography';

import ScrollProgress from './components/ScrollProgress';
import SafeBoundary from './components/SafeBoundary';
import FloatingStickers from './components/FloatingStickers';

import HeroSection from './sections/HeroSection';
import GuestGreeting from './sections/GuestGreeting';
import ParentsSection from './sections/ParentsSection';
import CountdownSection from './sections/CountdownSection';
import CeremonyDetails from './sections/CeremonyDetails';
import GallerySection from './sections/GallerySection';
import RsvpSectionWrapper from './sections/RsvpSectionWrapper';
import TableSection from './sections/TableSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

import { buildInvitationViewModel, type InvitationViewModelProps } from './viewModel';

import './invitation-v2.css';

export default function WeddingInvitation(props: InvitationViewModelProps) {
  const invitation = buildInvitationViewModel(props);
  const { guest, eventToken } = props;

  const revealStorageKey = `aradhana-invite-opened:${eventToken ?? 'preview'}`;
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(revealStorageKey) === '1';
    } catch {
      return false;
    }
  });
  const [openedEarlier] = useState(revealed);
  const musicRef = useRef<MusicControlHandle>(null);
  const handleReveal = () => {
    try {
      sessionStorage.setItem(revealStorageKey, '1');
    } catch {
      /* ignore storage errors (private mode) */
    }
    setRevealed(true);
  };

  useSmoothScroll(revealed);

  useEffect(() => {
    document.body.style.overflow = revealed ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [revealed]);

  useEffect(() => {
    document.title = `${invitation.groom_name} & ${invitation.bride_name} · Wedding`;
  }, [invitation.groom_name, invitation.bride_name]);

  return (
    <div
      className="inv2-root grain-overlay"
      style={{ position: 'relative', ...(props.typography ? typographyStyle(props.typography) : {}) }}
    >
      <AnimatePresence>
        {!revealed && (
          <RoseBloomReveal
            key="opening"
            groomName={invitation.groom_name}
            brideName={invitation.bride_name}
            onOpen={() => musicRef.current?.start()}
            onReveal={handleReveal}
          />
        )}
      </AnimatePresence>

      {revealed && (
        <>
          <SafeBoundary>
            {/* Above <main>'s zIndex:3 (which has opaque section backgrounds) so
                the ambient layers are actually visible over the content, not
                hidden behind it. Below MusicControl (z-50) and the envelope
                overlay (z-[120]) so those stay on top. */}
            <FloatingPetals zIndex={4} />
            <FloatingStickers zIndex={5} />
          </SafeBoundary>
          <ScrollProgress />
        </>
      )}

      {invitation.music_url && (
        <MusicControl ref={musicRef} src={invitation.music_url} showButton={revealed} autoPlay={openedEarlier} />
      )}

      <main style={{ position: 'relative', zIndex: 3 }}>
        <HeroSection invitation={invitation} showFindTable={!!props.tableInfo?.enabled} />
        <GuestGreeting guestName={guest?.guest_name} />
        <ParentsSection invitation={invitation} />
        <CountdownSection invitation={invitation} />
        <CeremonyDetails events={invitation.ceremony_events} />
        <TableSection tableInfo={props.tableInfo} />
        <GallerySection photos={invitation.gallery_photos.map((p) => p.photo_path)} />
        <RsvpSectionWrapper invitation={invitation} guest={guest} eventToken={eventToken} />
        <ContactSection invitation={invitation} />
        <FooterSection invitation={invitation} showTable={!!props.tableInfo?.enabled} />
      </main>
    </div>
  );
}
