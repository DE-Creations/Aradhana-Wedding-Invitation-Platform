export interface SeatedParty {
  id: number;
  guest_name: string;
  side?: "bride" | "groom" | null;
  /** Seats this party takes. */
  party_size: number;
}

export interface PlannerTable {
  id: number;
  table_name: string;
  seat_count: number;
  guests: SeatedParty[];
}

/** Party tints, cycled around a table so neighbours are easy to tell apart. */
export const PARTY_COLORS = ["#B8893B", "#8B3A4A", "#4F6F64", "#5B6C94", "#A0623D", "#7A5C86"];

export const partyColor = (index: number) => PARTY_COLORS[index % PARTY_COLORS.length];

export const seatsTaken = (table: PlannerTable) => table.guests.reduce((sum, g) => sum + g.party_size, 0);
