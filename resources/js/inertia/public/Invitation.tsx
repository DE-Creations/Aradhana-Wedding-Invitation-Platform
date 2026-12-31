import { usePage } from '@inertiajs/react';
import { PublicInvitationPage } from '@/pages/public/PublicInvitationPage';
import { GuestReplyProvider } from '@/components/invitation/guestReply';
import { PhoneFrame, usePhoneFrame } from '@/components/invitation/PhoneFrame';
import { DEFAULT_TYPOGRAPHY_KEY, invitationTemplates } from '@/data/invitationConstants';
import type { TableInfo } from '@/components/invitation/animated/types';

/** Covers whose top edge differs from the page colour: the phone's status bar follows them until they open. */
const COVER_COLORS: Record<string, string> = {
  'araliya-garden': '#CDC67E',
  'betel-blessing': '#EDD7B8',
  'carved-screen': '#81542F',
  'ceremonial-fan': '#040201',
  'cinnamon-twine': '#CEAA7E',
  'festival-night': '#021431',
  'fresco-clouds': '#C38040',
  'gilded-book': '#E9DABA',
  'golden-ewer': '#F3EEEB',
  'golden-lamp': '#110703',
  'golden-shore': '#F9D9AA',
  'heritage-weave': '#F4C181',
  'kanchi-silk': '#D09A2C',
  'kandyan-jewel': '#EBC69E',
  'lakeside-poruwa': '#979E71',
  'lantern-sky': '#3E2044',
  'lotus-pond': '#0E535D',
  'moonstone-court': '#C48244',
  'twilight-lake': '#0B1733',
  'villa-garden': '#EEDDC8',
  'navy-magnolia': '#253357',
  'palm-leaf-letter': '#E6D5B4',
  'pearl-majlis': '#B59870',
  'pot-of-plenty': '#FBE8D0',
  'royal-poruwa': '#5E0A17',
  'wedding-drum': '#A32A06',
};

export default function Invitation() {
  const { wedding, guest, coupleMainImage, coupleGalleryImages, eventToken, ceremonyEvents, tableInfo } = usePage<{
    wedding: any;
    guest: any;
    coupleMainImage: string | null;
    coupleGalleryImages: string[];
    eventToken: string;
    ceremonyEvents: any[];
    tableInfo?: TableInfo | null;
  }>().props;

  const showInPhone = usePhoneFrame();

  const params = new URLSearchParams(window.location.search);
  const templateKey = params.get('template') ?? wedding?.template_key ?? 'noir-aurelle';

  if (showInPhone) {
    return (
      <PhoneFrame
        title={`${wedding?.bride_name} & ${wedding?.groom_name} wedding invitation`}
        backdrop={coupleMainImage}
        color={invitationTemplates.find((t) => t.key === templateKey)?.colors[0]}
        coverColor={COVER_COLORS[templateKey]}
      />
    );
  }

  const typographyKey = params.get('typography') ?? wedding?.typography_key ?? DEFAULT_TYPOGRAPHY_KEY;

  return (
    <GuestReplyProvider saved={guest?.reply ?? null}>
      <PublicInvitationPage
        templateKey={templateKey}
        typographyKey={typographyKey}
        wedding={wedding}
        guest={guest}
        eventToken={eventToken}
        coupleMainImage={coupleMainImage}
        coupleGalleryImages={coupleGalleryImages ?? []}
        ceremonyEvents={ceremonyEvents ?? []}
        tableInfo={tableInfo ?? null}
      />
    </GuestReplyProvider>
  );
}
