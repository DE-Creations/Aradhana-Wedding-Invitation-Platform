import { CalendarClock } from "lucide-react";
import { format, parseISO } from "date-fns";

export type ClosedAccount = {
  id: string;
  couple: string;
  expire_date: string;
  /** Day the photos, guests, replies and tables are deleted for good. */
  delete_date: string;
  photos: number;
  guests: number;
  tables: number;
};

const day = (date: string) => format(parseISO(date), "d MMM yyyy");
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Tells the admin whose wedding data will be deleted, and when, while there is still time to stop it. */
export const ClosedAccountsNotice = ({ accounts, onChangeDate }: { accounts: ClosedAccount[]; onChangeDate: (id: string) => void }) => {
  if (accounts.length === 0) return null;

  return (
    <section className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 md:p-6">
      <div className="flex items-start gap-3">
        <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">Closed accounts waiting for deletion</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Nothing can be recovered after the delete date. To stop it, give the client a new expire date.</p>
        </div>
      </div>
      <ul className="mt-4 divide-y divide-border/60">
        {accounts.map((account) => (
          <li key={account.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-foreground">{account.couple}</p>
              <p className="text-sm text-muted-foreground">
                Last day {day(account.expire_date)} · {count(account.photos, "photo")}, {count(account.guests, "guest")}, {count(account.tables, "table")}
              </p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-destructive">Deletes {day(account.delete_date)}</p>
              <button type="button" onClick={() => onChangeDate(account.id)} className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                Change date
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
