import { createContext, useContext, useState, type ReactNode } from "react";

/** The answer a guest has already given to the couple. */
export interface GuestReply {
  attending: boolean;
  /** Missing when the couple recorded the answer by hand without a number. */
  count: number | null;
  note: string;
}

type ReplyState = [GuestReply | null, (reply: GuestReply) => void];
const ReplyContext = createContext<ReplyState | null>(null);

/** Shares the guest's saved reply, so every "Respond" button on the page agrees. */
export function GuestReplyProvider({ saved, children }: { saved: GuestReply | null; children: ReactNode }) {
  return <ReplyContext.Provider value={useState(saved)}>{children}</ReplyContext.Provider>;
}

export function useGuestReply(): ReplyState {
  const alone = useState<GuestReply | null>(null);
  return useContext(ReplyContext) ?? alone;
}
