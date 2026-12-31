import { useLayoutEffect, useRef, useState } from "react";
import { Eye, Save, Check, Music, Upload, Trash2, Play, Pause } from "lucide-react";
import {
  invitationTemplates,
  templateCategories,
  typographyOptions,
  typographyCategories,
  getTypographyOption,
  type TemplateCategoryKey,
  type TypographyCategoryKey,
} from "@/data/invitationConstants";
import { typographyStyle, useTypographyFonts } from "@/lib/typography";
import { DesignThumbnail } from "@/components/invitation/DesignThumbnail";
import { router } from "@inertiajs/react";
import { toast } from "@/components/ui/sonner";

interface WeddingData {
  bride_name?: string;
  groom_name?: string;
  event_date?: string;
  venue_name?: string;
  event_token?: string;
}

type CeremonyEvent = {
  label: string;
  date: string;
  venue: string;
  start_time: string;
  end_time: string;
  google_maps_link?: string;
};

interface InvitationDesignPageProps {
  onNavigate: (page: string) => void;
  selectedTemplate: string;
  selectedTypography: string;
  onTemplateChange: (templateKey: string) => void;
  onTypographyChange: (typographyKey: string) => void;
  weddingData?: WeddingData;
  coupleMainImage?: string;
  coupleGalleryImages?: string[];
  ceremonyEvents?: CeremonyEvent[];
  backgroundMusicUrl?: string | null;
  backgroundMusicLabel?: string | null;
  onSaved?: () => void;
}

/** The list is kept in the order designs were made, so the picker shows it backwards. */
const newestFirst = [...invitationTemplates].reverse();

interface CategoryTabsProps<K extends string> {
  label: string;
  tabs: { key: K; name: string; count?: number }[];
  active: K;
  /** Tab holding the saved choice; it gets a small dot. */
  chosen?: K;
  onSelect: (key: K) => void;
}

/** One swipeable row of pills on phones, wrapped onto more lines on larger screens. */
function CategoryTabs<K extends string>({ label, tabs, active, chosen, onSelect }: CategoryTabsProps<K>) {
  const row = useRef<HTMLDivElement>(null);
  const placed = useRef(false);
  // Keep the active tab in the middle of the row on phones.
  useLayoutEffect(() => {
    const center = (behavior: ScrollBehavior) => {
      const list = row.current;
      const tab = list?.querySelector<HTMLElement>("[aria-selected=true]");
      if (list && tab) list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior });
    };
    center(placed.current ? "smooth" : "auto");
    // The tabs get a little wider once their font has loaded.
    if (!placed.current) document.fonts.ready.then(() => center("auto"));
    placed.current = true;
  }, [active]);

  return (
    <div ref={row} role="tablist" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
      {tabs.map(({ key, name, count }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onSelect(key)}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${isActive ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
          >
            {name}
            {count !== undefined && <span className="text-xs tabular-nums opacity-70">{count}</span>}
            {key === chosen && <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-label="Contains your current choice" />}
          </button>
        );
      })}
    </div>
  );
}

export const InvitationDesignPage = ({
  onNavigate,
  selectedTemplate,
  selectedTypography,
  onTemplateChange,
  onTypographyChange,
  weddingData,
  coupleMainImage = "",
  coupleGalleryImages = [],
  ceremonyEvents = [],
  backgroundMusicUrl,
  backgroundMusicLabel,
  onSaved,
}: InvitationDesignPageProps) => {
  void coupleGalleryImages;
  void ceremonyEvents;
  const brideName = weddingData?.bride_name ?? "Bride";
  const groomName = weddingData?.groom_name ?? "Groom";

  const selectedTypographyConfig = getTypographyOption(selectedTypography);
  useTypographyFonts(typographyOptions);
  const [activeCategory, setActiveCategory] = useState<TypographyCategoryKey>(selectedTypographyConfig.category);
  const categoryOptions = typographyOptions.filter((t) => t.category === activeCategory);
  const activeCategoryInfo = typographyCategories.find((c) => c.key === activeCategory);

  const selectedCategory = invitationTemplates.find((t) => t.key === selectedTemplate)?.categoryKey;
  const [designCategory, setDesignCategory] = useState<TemplateCategoryKey | "all">("sinhala");
  const shownTemplates = newestFirst.filter((t) => designCategory === "all" || t.categoryKey === designCategory);
  const designRow = useRef<HTMLDivElement>(null);
  // On phones the designs are one swipeable row: every tab starts at its newest design.
  useLayoutEffect(() => {
    if (designRow.current) designRow.current.scrollLeft = 0;
  }, [designCategory]);

  const [isSaving, setIsSaving] = useState(false);
  const [musicUploading, setMusicUploading] = useState(false);
  const [musicDeleting, setMusicDeleting] = useState(false);
  const musicFileRef = useRef<HTMLInputElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const handleMusicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMusicUploading(true);
    const formData = new FormData();
    formData.append("background_music", file);
    router.post("/settings/music", formData, {
      forceFormData: true,
      onFinish: () => setMusicUploading(false),
    });
  };

  const handleMusicDelete = () => {
    if (!confirm("Remove background music?")) return;
    setMusicDeleting(true);
    router.post("/settings/music/destroy", {}, { onFinish: () => setMusicDeleting(false) });
  };

  const handleSave = () => {
    setIsSaving(true);
    router.post("/design", {
      template_key: selectedTemplate,
      typography_key: selectedTypography,
    }, {
      preserveScroll: true,
      onSuccess: () => {
        onSaved?.();
        toast.success("Invitation design saved");
      },
      onError: () => toast.error("Could not save the invitation design"),
      onFinish: () => setIsSaving(false),
    });
  };

  const togglePreviewAudio = () => {
    const audio = previewAudioRef.current;
    if (!audio) return;
    if (previewPlaying) {
      audio.pause();
      setPreviewPlaying(false);
    } else {
      audio.play().then(() => setPreviewPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="animate-fade-in space-y-6" style={typographyStyle(selectedTypographyConfig)}>
      {/* Sticky header: Save and Preview stay in reach while choosing */}
      <div className="sticky -top-4 z-20 md:-top-6 lg:-top-8 -mx-4 -mt-4 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur md:-mx-6 md:-mt-6 md:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <div className="min-w-0">
          <h1 className="truncate font-display text-xl font-bold text-foreground md:text-2xl">Invitation Design</h1>
          <p className="hidden text-xs text-muted-foreground sm:block">Choose your invitation style and typography</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => onNavigate("invitation")}
            className="flex items-center gap-1.5 rounded-lg border border-primary/40 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Eye className="h-4 w-4" />
            <span className="sm:hidden">Preview</span>
            <span className="hidden sm:inline">Full Preview</span>
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            <Save className="h-4 w-4" /> {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Template selection: one swipeable row on phones, a grid on larger screens */}
      <section>
        <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Design</h2>
        <CategoryTabs<TemplateCategoryKey | "all">
          label="Design styles"
          tabs={[
            { key: "all", name: "All", count: invitationTemplates.length },
            ...templateCategories.map(({ key, name }) => ({ key, name, count: invitationTemplates.filter((t) => t.categoryKey === key).length })),
          ]}
          active={designCategory}
          chosen={selectedCategory}
          onSelect={setDesignCategory}
        />
        <p className="mb-3 mt-2 text-xs text-muted-foreground">
          {templateCategories.find((c) => c.key === designCategory)?.description ?? "Every design in one place"}
        </p>
        <div ref={designRow} className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible lg:grid-cols-5 xl:grid-cols-6 md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {shownTemplates.map((template) => {
            const isSelected = selectedTemplate === template.key;
            return (
              <button
                key={template.id}
                type="button"
                title={template.description}
                aria-pressed={isSelected}
                onClick={() => onTemplateChange(template.key)}
                className={`w-[9.25rem] shrink-0 snap-start overflow-hidden rounded-xl border-2 bg-card text-left transition-all md:w-auto ${isSelected ? "border-primary shadow-elevated ring-2 ring-primary/20" : "border-border shadow-card hover:border-primary/30"}`}
              >
                <div className="relative aspect-[9/16] overflow-hidden bg-muted/20 p-1.5">
                  <div className="h-full w-full overflow-hidden rounded-lg">
                    <DesignThumbnail
                      templateKey={template.key}
                      brideName={brideName}
                      groomName={groomName}
                      photo={coupleMainImage}
                      fontFamily={selectedTypographyConfig.headingFamily}
                    />
                  </div>
                  {isSelected && (
                    <div className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                      <Check className="h-3.5 w-3.5 text-primary-foreground" />
                    </div>
                  )}
                </div>
                <div className="px-2.5 pb-2.5 pt-1.5">
                  <h3 className="truncate font-display text-sm font-semibold text-foreground">{template.name}</h3>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="truncate text-[10px] text-muted-foreground">{template.label}</p>
                    <div className="flex shrink-0 gap-0.5">
                      {template.colors.slice(0, 3).map((c, ci) => (
                        <span key={ci} className="h-2.5 w-2.5 rounded-full border border-border" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography: pick a category, then one of its pairings */}
      <section>
        <h2 className="font-display text-lg font-semibold text-foreground">Typography</h2>
        <p className="mb-3 text-xs text-muted-foreground">Every style also shows Sinhala and Tamil letters correctly.</p>
        <CategoryTabs<TypographyCategoryKey>
          label="Typography categories"
          tabs={typographyCategories}
          active={activeCategory}
          chosen={selectedTypographyConfig.category}
          onSelect={setActiveCategory}
        />
        {activeCategoryInfo && <p className="mt-2 text-xs text-muted-foreground">{activeCategoryInfo.description}</p>}

        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          {categoryOptions.map((typo) => {
            const isSelected = selectedTypography === typo.key;
            return (
              <button
                key={typo.id}
                type="button"
                style={typographyStyle(typo)}
                onClick={() => onTypographyChange(typo.key)}
                className={`rounded-xl border-2 p-3 text-left transition-all ${isSelected ? "border-primary shadow-elevated ring-2 ring-primary/20" : "border-border shadow-card hover:border-primary/30"}`}
              >
                <div className={`${typo.headingFont} break-words text-2xl leading-tight text-foreground`}>
                  {brideName} &amp; {groomName}
                </div>
                {activeCategoryInfo?.sample && (
                  <div className={`${typo.headingFont} mt-1 break-words text-lg leading-normal text-primary`}>{activeCategoryInfo.sample}</div>
                )}
                <div className="mt-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-foreground">{typo.name}</h4>
                    <p className="truncate text-[11px] text-muted-foreground">{typo.label}</p>
                  </div>
                  {isSelected && <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Background music: one compact row */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-foreground">
          <Music className="h-4 w-4 text-muted-foreground" /> Background Music
        </h2>
        <div className="rounded-xl border border-border bg-card p-3 shadow-card">
          {backgroundMusicUrl ? (
            <div className="flex items-center gap-3">
              <button
                onClick={togglePreviewAudio}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                aria-label={previewPlaying ? "Pause preview" : "Play preview"}
              >
                {previewPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <audio ref={previewAudioRef} src={backgroundMusicUrl} onEnded={() => setPreviewPlaying(false)} preload="none" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{backgroundMusicLabel ?? "Background music"}</p>
                <p className="text-xs text-muted-foreground">Plays when guests open your invitation</p>
              </div>
              <label
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                title="Replace track"
                aria-label="Replace track"
              >
                <Upload className="h-4 w-4" />
                <input ref={musicFileRef} type="file" accept="audio/mpeg,audio/mp4,audio/x-m4a" className="hidden" onChange={handleMusicUpload} disabled={musicUploading} />
              </label>
              <button
                onClick={handleMusicDelete}
                disabled={musicDeleting}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                aria-label="Remove music"
                title="Remove music"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className={`flex cursor-pointer items-center gap-3 rounded-lg border border-dashed p-3 transition-colors ${musicUploading ? "border-primary/40 bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/30"}`}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                <Music className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{musicUploading ? "Uploading…" : "Upload your song"}</p>
                <p className="text-xs text-muted-foreground">MP3 or M4A · up to 5 MB</p>
              </div>
              <input ref={musicFileRef} type="file" accept="audio/mpeg,audio/mp4,audio/x-m4a" className="hidden" onChange={handleMusicUpload} disabled={musicUploading} />
            </label>
          )}
        </div>
      </section>
    </div>
  );
};

export default InvitationDesignPage;
