import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { invitationTemplates } from "@/data/invitationConstants";
import type { OpeningProps } from "../invitation/openings/types";
import { CollectionInvitation, type CollectionInvitationProps } from "./CollectionInvitation";
import type { CollectionDesignSpec, CustomPageDesign } from "./types";

type DesignProps = Omit<CollectionInvitationProps, "design"> & Pick<OpeningProps, "onOpen" | "onReveal">;

// One chunk per design, so a guest downloads only the design they were sent.
const modules = import.meta.glob<{ default: CollectionDesignSpec | CustomPageDesign }>("./designs/*/index.tsx");

const DESIGNS: Record<string, LazyExoticComponent<ComponentType<DesignProps>>> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [
    path.split("/")[2],
    lazy(async () => {
      const { default: design } = await load();
      const { Opening } = design;
      return {
        default: ({ onOpen, onReveal, ...props }: DesignProps) => (
          <>
            {!props.revealed && (
              <Opening brideName={props.wedding.bride_name} groomName={props.wedding.groom_name} guestName={props.guest?.guest_name} onOpen={onOpen} onReveal={onReveal} />
            )}
            {"Page" in design ? <design.Page {...props} /> : <CollectionInvitation design={design} {...props} />}
          </>
        ),
      };
    }),
  ]),
);

export const isCollectionDesign = (key: string) => key in DESIGNS;

export function CollectionDesign({ designKey, ...props }: DesignProps & { designKey: string }) {
  const Design = DESIGNS[designKey];
  const background = invitationTemplates.find((t) => t.key === designKey)?.colors[0];
  return (
    <Suspense fallback={<div className="min-h-[100svh]" style={{ background }} />}>
      <Design {...props} />
    </Suspense>
  );
}
