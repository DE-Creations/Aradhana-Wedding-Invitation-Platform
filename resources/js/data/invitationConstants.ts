import { collectionTemplates } from "./collectionTemplates";
// Static configuration — these are design options, not DB data.

export type TemplateCategoryKey = "sinhala" | "tamil" | "muslim" | "christian" | "western" | "eastern";

export interface InvitationTemplate {
  id: string;
  key: string;
  name: string;
  label: string;
  description: string;
  colors: string[];
  bgStyle: string;
  categoryKey: TemplateCategoryKey;
}

export type TypographyCategoryKey = "basic" | "professional" | "fancy" | "modern" | "artistic" | "sinhala" | "tamil";

export interface TypographyOption {
  id: string;
  key: string;
  name: string;
  label: string;
  description: string;
  category: TypographyCategoryKey;
  /** Utility classes applied to heading / body text (resolved through the --t-heading / --t-body CSS variables). */
  headingFont: string;
  bodyFont: string;
  /** Raw CSS font-family stacks written to the CSS variables. */
  headingFamily: string;
  bodyFamily: string;
  /** Google Fonts css2 "family" specs this pair needs. */
  googleFonts: string[];
}

/** Tabs of the design picker, by tradition and style. Every design belongs to exactly one. */
export const templateCategories: { key: TemplateCategoryKey; name: string; description: string }[] = [
  { key: "sinhala", name: "Sinhala", description: "Poruwa, oil lamps, lotus and Kandyan arts" },
  { key: "tamil", name: "Tamil", description: "Kolam, silk, jasmine and temple gold" },
  { key: "muslim", name: "Muslim", description: "Lanterns, arches, henna and garden tiles" },
  { key: "christian", name: "Christian", description: "Chapel glass, lace, olive wreaths and soft white" },
  { key: "western", name: "Western", description: "Modern, romantic and glamorous looks for any couple" },
  { key: "eastern", name: "Eastern", description: "Island scenery, sapphires, peacocks and water lilies" },
];

/** Template key for the cinematic invitation-v2 design (its own full layout, not a SOLID_THEMES entry). */
export const CINEMATIC_TEMPLATE_KEY = "aradhana-cinematic";

/** Template key for the Crimson Unveil design (invitation-v3). */
export const CRIMSON_TEMPLATE_KEY = "crimson-unveil";

/** Template key for the Silver Pearl design (invitation-v4). */
export const SILVER_TEMPLATE_KEY = "silver-pearl";

export const invitationTemplates: InvitationTemplate[] = [
  {
    // Key kept as "noir-aurelle" for backwards compatibility with weddings that
    // already saved this template_key; only the display name changed to "Photo Story".
    id: "tmpl-2",
    key: "noir-aurelle",
    name: "Photo Story",
    label: "Charcoal & Antique Gold",
    description: "Opens like a camera shutter onto your photo. Near-black charcoal with fine antique-gold hairlines and ivory serif type, rose petals drifting past. Understated, editorial, and quietly luxurious.",
    colors: ["#101014", "#C9A96E", "#E8D5A3", "#F5F1E8"],
    bgStyle: "bg-[#101014]",
    categoryKey: "western",
  },
  {
    id: "tmpl-7",
    key: CINEMATIC_TEMPLATE_KEY,
    name: "Gilded Rose",
    label: "Rose Bloom & Live Countdown",
    description: "A gilded rosebud blooms open onto a parallax hero, live countdown, rose-petal ambiance, and background music — the most immersive design.",
    colors: ["#0D0D0D", "#C9A96E", "#FAF7F2", "#8B3A4A"],
    bgStyle: "bg-[#0D0D0D]",
    categoryKey: "western",
  },
  {
    id: "tmpl-8",
    key: CRIMSON_TEMPLATE_KEY,
    name: "Crimson Unveil",
    label: "Crimson & Gold",
    description: "A deep crimson cover with glowing gold accents, twinkling stars and an unveil-style opening. Ceremonial, warm and richly ornamented.",
    colors: ["#2A060C", "#681322", "#C9A227", "#F5E6C8"],
    bgStyle: "bg-[#2A060C]",
    categoryKey: "western",
  },
  {
    id: "tmpl-9",
    key: SILVER_TEMPLATE_KEY,
    name: "Silver Pearl",
    label: "Pearl White & Silver-Blue",
    description: "A light, frosted-glass invitation with a pearl cover card, soft floating orbs, a lineup timeline and a table finder. Calm, modern and mobile-first.",
    colors: ["#F8FAFD", "#C9D3E3", "#5B7AA6", "#1C2A44"],
    bgStyle: "bg-[#EEF2F8]",
    categoryKey: "christian",
  },
  // Designs below are built on components/invitation-collection (one folder per key).
  {
    id: "tmpl-10",
    key: "golden-lamp",
    name: "Golden Lamp",
    label: "Dark Bronze & Flame Gold",
    description: "A tall brass lamp catches light in the dark, flame by flame, between curtains of jasmine. Guests light three clay lamps to see the date.",
    colors: ["#411503", "#F5BD4B", "#C24A16", "#2A0D03"],
    bgStyle: "bg-[#411503]",
    categoryKey: "sinhala",
  },
  {
    id: "tmpl-11",
    key: "silk-kolam",
    name: "Silk Kolam",
    label: "Plum Silk & Marigold",
    description: "A kolam draws itself in one line, then plum silk parts to reveal the couple. Woven gold borders, a mango-leaf garland and marigold petals.",
    colors: ["#4A0D33", "#F0B54A", "#E2711D", "#FFF1DC"],
    bgStyle: "bg-[#4A0D33]",
    categoryKey: "tamil",
  },
  {
    id: "tmpl-12",
    key: "emerald-lantern",
    name: "Emerald Lantern",
    label: "Emerald & Champagne Gold",
    description: "Carved lattice doors swing open onto golden light. Deep emerald, pointed arches, swaying lanterns and quietly twinkling stars.",
    colors: ["#0B3328", "#D8B66A", "#F6EFDC", "#1C5A47"],
    bgStyle: "bg-[#0B3328]",
    categoryKey: "muslim",
  },
  {
    id: "tmpl-13",
    key: "blush-garden",
    name: "Blush Garden",
    label: "Blush Roses & Sage",
    description: "A satin bow unties and the card lifts away. Soft white and blush with garden roses, eucalyptus and floating petals and hearts.",
    colors: ["#FFFAF7", "#EFC3C0", "#A35763", "#8FA58A"],
    bgStyle: "bg-[#FFFAF7]",
    categoryKey: "christian",
  },
  ...collectionTemplates,
];

/** `sample` shows the script itself on the cards, since the couple's names may be typed in English. */
export const typographyCategories: { key: TypographyCategoryKey; name: string; description: string; sample?: string }[] = [
  { key: "basic", name: "Basic", description: "Simple, friendly and easy to read" },
  { key: "professional", name: "Professional", description: "Formal serif and sans pairings for a polished look" },
  { key: "fancy", name: "Fancy", description: "Flowing calligraphy for names with a refined serif" },
  { key: "modern", name: "Modern", description: "Light, airy signatures and clean sans-serif" },
  { key: "artistic", name: "Artistic", description: "Hand-drawn and delicate, full of personality" },
  { key: "sinhala", name: "සිංහල", description: "Designed for names and details typed in Sinhala", sample: "විවාහ මංගල්‍යය" },
  { key: "tamil", name: "தமிழ்", description: "Designed for names and details typed in Tamil", sample: "திருமண விழா" },
];

export const DEFAULT_TYPOGRAPHY_KEY = "professional-playfair-montserrat";

const HEADING = "font-t-heading";
const BODY = "font-t-body";

/** Google Fonts css2 spec of every family a pairing can use. */
const FONT_SPECS = {
  "Abhaya Libre": "Abhaya Libre:wght@400;600;700",
  "Alex Brush": "Alex Brush",
  "Allura": "Allura",
  "Amatic SC": "Amatic SC:wght@400;700",
  "Arima": "Arima:wght@400;600",
  "Catamaran": "Catamaran:wght@300;400;600",
  "Cinzel": "Cinzel:wght@400;600",
  "Cormorant Garamond": "Cormorant Garamond:ital,wght@0,400;0,600;1,400",
  "EB Garamond": "EB Garamond:ital,wght@0,400;0,600;1,400",
  "Great Vibes": "Great Vibes",
  "Hind Madurai": "Hind Madurai:wght@300;400;600",
  "Josefin Sans": "Josefin Sans:wght@300;400;600",
  "Jost": "Jost:wght@300;400;600",
  "Kavivanar": "Kavivanar",
  "Lato": "Lato:wght@300;400;700",
  "Libre Baskerville": "Libre Baskerville:ital,wght@0,400;0,700;1,400",
  "Lora": "Lora:ital,wght@0,400;0,600;1,400",
  "Maname": "Maname",
  "Marcellus": "Marcellus",
  "Montserrat": "Montserrat:wght@300;400;600",
  "Mukta Malar": "Mukta Malar:wght@300;400;600",
  "Mulish": "Mulish:wght@300;400;600",
  "Noto Sans Sinhala": "Noto Sans Sinhala:wght@300;400;600",
  "Noto Sans Tamil": "Noto Sans Tamil:wght@300;400;600",
  "Noto Serif Sinhala": "Noto Serif Sinhala:wght@400;600",
  "Noto Serif Tamil": "Noto Serif Tamil:wght@400;600",
  "Parisienne": "Parisienne",
  "Pinyon Script": "Pinyon Script",
  "Playfair Display": "Playfair Display:wght@400;600;700",
  "Raleway": "Raleway:wght@300;400;600",
  "Sacramento": "Sacramento",
  "Tangerine": "Tangerine:wght@400;700",
  "Tiro Tamil": "Tiro Tamil",
  "Yaldevi": "Yaldevi:wght@300;400;600",
} as const;

type FontFamily = keyof typeof FONT_SPECS;

/**
 * Sinhala and Tamil companions per style. They sit behind the main font, so the
 * browser uses (and downloads) them only for letters the main font lacks.
 */
const COMPANIONS: Record<"serif" | "sans" | "script", { fonts: FontFamily[]; generic: string }> = {
  serif: { fonts: ["Abhaya Libre", "Noto Serif Tamil"], generic: "serif" },
  sans: { fonts: ["Noto Sans Sinhala", "Noto Sans Tamil"], generic: "sans-serif" },
  script: { fonts: ["Maname", "Arima"], generic: "cursive" },
};

type FontChoice = [family: FontFamily, style: keyof typeof COMPANIONS];

const fontsOf = ([family, style]: FontChoice) => Array.from(new Set([family, ...COMPANIONS[style].fonts]));
const stackOf = (choice: FontChoice) => [...fontsOf(choice).map((f) => `'${f}'`), COMPANIONS[choice[1]].generic].join(", ");

const pairing = (
  id: string,
  category: TypographyCategoryKey,
  key: string,
  name: string,
  label: string,
  description: string,
  heading: FontChoice,
  body: FontChoice,
): TypographyOption => ({
  id,
  key,
  name,
  label,
  description,
  category,
  headingFont: HEADING,
  bodyFont: BODY,
  headingFamily: stackOf(heading),
  bodyFamily: stackOf(body),
  googleFonts: Array.from(new Set([...fontsOf(heading), ...fontsOf(body)])).map((f) => FONT_SPECS[f]),
});

/** Keys are saved on weddings: add new pairings freely, but never rename an existing key. */
export const typographyOptions: TypographyOption[] = [
  pairing("typo-1", "basic", "basic-lora-lato", "Soft Serif", "Lora & Lato", "Warm Lora headings with clean, readable Lato details. Friendly and uncomplicated.", ["Lora", "serif"], ["Lato", "sans"]),
  pairing("typo-2", "basic", "basic-baskerville-raleway", "Book Classic", "Libre Baskerville & Raleway", "A traditional book serif for names with a light, modern Raleway body.", ["Libre Baskerville", "serif"], ["Raleway", "sans"]),
  pairing("typo-3", "professional", "professional-playfair-montserrat", "Formal Editorial", "Playfair Display & Montserrat", "High-contrast Playfair Display with crisp Montserrat for dates, times and venues.", ["Playfair Display", "serif"], ["Montserrat", "sans"]),
  pairing("typo-4", "professional", "professional-cinzel-lora", "Roman Heritage", "Cinzel & Lora", "Stately Cinzel capitals paired with a soft Lora body. Traditional and dignified.", ["Cinzel", "serif"], ["Lora", "serif"]),
  pairing("typo-5", "fancy", "fancy-great-vibes-playfair", "Grand Calligraphy", "Great Vibes & Playfair Display", "Sweeping Great Vibes names grounded by an elegant Playfair Display body.", ["Great Vibes", "script"], ["Playfair Display", "serif"]),
  pairing("typo-6", "fancy", "fancy-allura-lora", "Romantic Script", "Allura & Lora", "Graceful Allura lettering with a gentle Lora body for a romantic feel.", ["Allura", "script"], ["Lora", "serif"]),
  pairing("typo-7", "modern", "modern-sacramento-montserrat", "Fresh Signature", "Sacramento & Montserrat", "A light, casual signature script with clean Montserrat details.", ["Sacramento", "script"], ["Montserrat", "sans"]),
  pairing("typo-8", "modern", "modern-josefin-cormorant", "Chic Minimal", "Josefin Sans & Cormorant Garamond", "Geometric Josefin Sans headings with refined Cormorant Garamond text.", ["Josefin Sans", "sans"], ["Cormorant Garamond", "serif"]),
  pairing("typo-9", "artistic", "artistic-tangerine-cormorant", "Delicate Ink", "Tangerine & Cormorant Garamond", "Fine, pen-drawn Tangerine calligraphy with understated Cormorant Garamond.", ["Tangerine", "script"], ["Cormorant Garamond", "serif"]),
  pairing("typo-10", "artistic", "artistic-amatic-lato", "Hand-Drawn", "Amatic SC & Lato", "Playful hand-lettered Amatic SC with friendly Lato. Relaxed and full of character.", ["Amatic SC", "script"], ["Lato", "sans"]),
  pairing("typo-11", "basic", "basic-marcellus-mulish", "Quiet Elegance", "Marcellus & Mulish", "Graceful Marcellus capitals with soft, easy-to-read Mulish details.", ["Marcellus", "serif"], ["Mulish", "sans"]),
  pairing("typo-12", "professional", "professional-garamond-jost", "Fine Stationery", "EB Garamond & Jost", "Classic Garamond, like printed stationery, with neat Jost for the details.", ["EB Garamond", "serif"], ["Jost", "sans"]),
  pairing("typo-13", "fancy", "fancy-pinyon-garamond", "Royal Script", "Pinyon Script & EB Garamond", "Formal copperplate script for names, balanced by a refined Garamond body.", ["Pinyon Script", "script"], ["EB Garamond", "serif"]),
  pairing("typo-14", "modern", "modern-parisienne-jost", "Paris Evening", "Parisienne & Jost", "A relaxed French-style script with light, geometric Jost.", ["Parisienne", "script"], ["Jost", "sans"]),
  pairing("typo-15", "artistic", "artistic-alex-brush-mulish", "Brush Romance", "Alex Brush & Mulish", "Flowing brush lettering with gentle Mulish text.", ["Alex Brush", "script"], ["Mulish", "sans"]),
  pairing("typo-16", "sinhala", "sinhala-maname-noto", "Heritage Sinhala", "Maname & Noto Sans Sinhala", "Graceful, traditional Sinhala lettering for names with clear details.", ["Maname", "script"], ["Noto Sans Sinhala", "sans"]),
  pairing("typo-17", "sinhala", "sinhala-abhaya-yaldevi", "Classic Sinhala", "Abhaya Libre & Yaldevi", "A timeless Sinhala book face with light, modern Yaldevi.", ["Abhaya Libre", "serif"], ["Yaldevi", "sans"]),
  pairing("typo-18", "sinhala", "sinhala-serif-noto", "Formal Sinhala", "Noto Serif Sinhala & Abhaya Libre", "A poised Sinhala serif that suits formal family invitations.", ["Noto Serif Sinhala", "serif"], ["Abhaya Libre", "serif"]),
  pairing("typo-19", "tamil", "tamil-tiro-hind", "Literary Tamil", "Tiro Tamil & Hind Madurai", "Elegant Tamil book lettering with crisp, clear details.", ["Tiro Tamil", "serif"], ["Hind Madurai", "sans"]),
  pairing("typo-20", "tamil", "tamil-arima-catamaran", "Festive Tamil", "Arima & Catamaran", "Soft, rounded Tamil display letters with a clean modern body.", ["Arima", "script"], ["Catamaran", "sans"]),
  pairing("typo-21", "tamil", "tamil-kavivanar-mukta", "Hand-Inked Tamil", "Kavivanar & Mukta Malar", "Slanted, handwritten Tamil for a warm, personal touch.", ["Kavivanar", "script"], ["Mukta Malar", "sans"]),
];

/** Resolves a saved typography key, falling back to the default pairing for unknown or empty keys. */
export const getTypographyOption = (key?: string | null): TypographyOption =>
  typographyOptions.find((t) => t.key === key) ??
  typographyOptions.find((t) => t.key === DEFAULT_TYPOGRAPHY_KEY) ??
  typographyOptions[0];
