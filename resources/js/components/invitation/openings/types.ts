export interface OpeningProps {
  brideName?: string;
  groomName?: string;
  /** Fires synchronously inside the guest's tap (starts the music). */
  onOpen?: () => void;
  /** Fires when the animation has finished and the cover can be removed. */
  onReveal?: () => void;
}

export const initialOf = (name: string | undefined, fallback: string) =>
  (name?.trim() || fallback).charAt(0).toUpperCase();
