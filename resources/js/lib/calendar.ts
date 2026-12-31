import type { CeremonyEvent, WeddingData } from "@/components/invitation/animated/types";

/** "Add to Google Calendar" link for one ceremony. */
export function buildGoogleCalendarUrl(w: WeddingData, ev?: CeremonyEvent): string {
  if (!ev) return "#";
  const fmt = (date: string, time: string) => `${date.split("-").join("")}T${(time || "00:00").split(":").join("")}00`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${w.bride_name} & ${w.groom_name} Wedding`,
    dates: `${fmt(ev.date, ev.start_time)}/${fmt(ev.date, ev.end_time || ev.start_time)}`,
    details: `Join us in celebrating the wedding of ${w.bride_name} and ${w.groom_name}.\n\nVenue: ${ev.venue}`,
    location: ev.venue,
    ctz: "Asia/Colombo",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
