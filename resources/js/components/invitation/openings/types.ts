export interface OpeningProps {
  brideName?: string;
  groomName?: string;
  /** Guest the invitation was sent to, for covers that greet them. */
  guestName?: string;
  /** Fires synchronously inside the guest's tap (starts the music). */
  onOpen?: () => void;
  /** Fires when the animation has finished and the cover can be removed. */
  onReveal?: () => void;
}
