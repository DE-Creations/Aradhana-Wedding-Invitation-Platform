import type { ComponentType } from "react";
import type { OpeningProps } from "../invitation/openings/types";
import type { AmbienceProps } from "./Ambience";
import type { CollectionInvitationProps } from "./CollectionInvitation";

/** Colours of a design; written to the --col-* CSS variables used by collection.css. */
export interface CollectionPalette {
  /** Page background. */
  bg: string;
  /** Background of every second section. */
  alt: string;
  /** Headings and main text. */
  ink: string;
  /** Secondary text. */
  soft: string;
  accent: string;
  line: string;
  card: string;
  /** Solid background of the RSVP window. */
  modal: string;
  button: string;
  buttonInk: string;
}

export interface FrameProps {
  photo?: string | null;
  /** Shown inside the frame while the couple has no photo. */
  initials: string;
}

/** A design with its own page layout. It must still show every main part of the invitation. */
export interface CustomPageDesign {
  Opening: ComponentType<OpeningProps>;
  Page: ComponentType<Omit<CollectionInvitationProps, "design">>;
  Thumbnail: ComponentType<{ brideName: string; groomName: string; fontFamily: string }>;
}

/** Everything that makes one design different. The sections themselves are shared. */
export interface CollectionDesignSpec {
  palette: CollectionPalette;
  /** Extra class on the page root, for card shapes and similar small CSS changes. */
  className: string;
  /** Cover animation the guest taps to open. */
  Opening: ComponentType<OpeningProps>;
  /** The couple's photo in the design's own frame. */
  Frame: ComponentType<FrameProps>;
  /** Decoration behind the hero content. */
  HeroDecor?: ComponentType;
  /** Small ornament under section titles. */
  Divider: ComponentType;
  /** Edge between sections of different background. */
  Border?: ComponentType;
  ambience: AmbienceProps;
  /** More CSS variables for the page root, such as texture and foil. */
  vars?: Record<string, string>;
}
