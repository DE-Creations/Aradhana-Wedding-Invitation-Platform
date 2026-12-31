import { usePage } from '@inertiajs/react';
import { PublicInvitationPage } from '@/pages/public/PublicInvitationPage';
import { PhoneFrame, usePhoneFrame } from '@/components/invitation/PhoneFrame';
import { DEFAULT_TYPOGRAPHY_KEY, invitationTemplates } from '@/data/invitationConstants';
import type { TableInfo } from '@/components/invitation/animated/types';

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
      />
    );
  }

  const typographyKey = params.get('typography') ?? wedding?.typography_key ?? DEFAULT_TYPOGRAPHY_KEY;

  return (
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
  );
}
