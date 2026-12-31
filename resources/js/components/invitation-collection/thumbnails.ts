import type { ComponentType } from "react";
import type { SceneProps } from "../invitation/thumbnailScene";
import { LampThumbnail } from "./designs/golden-lamp/art";
import { KolamThumbnail } from "./designs/silk-kolam/art";
import { LanternThumbnail } from "./designs/emerald-lantern/art";
import { GardenThumbnail } from "./designs/blush-garden/art";

/** Picker pictures by design key. Kept apart from the designs so the picker does not load them all. */
export const COLLECTION_THUMBNAILS: Record<string, ComponentType<SceneProps>> = {
  "golden-lamp": LampThumbnail,
  "silk-kolam": KolamThumbnail,
  "emerald-lantern": LanternThumbnail,
  "blush-garden": GardenThumbnail,
};
