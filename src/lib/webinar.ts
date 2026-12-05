// Karriere-Webinar (machvertrieb.de/webinar). Termin + Zoom-Link HIER eintragen.
// Anmeldungen landen in Vertriebskader als Bewerber mit Kanal „karriere_webinar“. Es werden keine Mails verschickt.

export const WEBINAR = {
  titel: "Wie du im Vertrieb 120.000 € im Jahr verdienen kannst",
  /** Fester Termin, ISO mit Zeitzone, z. B. "2026-12-17T19:00:00+01:00". null = „Termin folgt“. */
  start: "2027-01-10T19:00:00+01:00" as string | null,
  dauerMin: 60,
  /** Fester Zoom-Link, erscheint nur auf der Danke-Seite. "" = Zugang kommt telefonisch. */
  zoomLink: "",
};

export function terminDatum(): Date | null {
  if (!WEBINAR.start) return null;
  const d = new Date(WEBINAR.start);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** „Do., 17.12. · 19 Uhr“ in Berliner Zeit, oder null. */
export function terminText(d = terminDatum()): { tag: string; uhr: string } | null {
  if (!d) return null;
  const tag = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit" }).format(d);
  const h = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" }).format(d);
  return { tag, uhr: h.endsWith(":00") ? `${h.slice(0, -3).replace(/^0/, "")} Uhr` : `${h} Uhr` };
}

/** Kalender-Datei (.ics) als Text – wird im Browser heruntergeladen, nicht verschickt. */
export function icsText(d: Date): string {
  const f = (x: Date) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ende = new Date(d.getTime() + WEBINAR.dauerMin * 60_000);
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//machvertrieb.de//Webinar//DE", "BEGIN:VEVENT",
    `UID:webinar-${f(d)}@machvertrieb.de`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(d)}`, `DTEND:${f(ende)}`,
    `SUMMARY:Karriere-Webinar mit Felix Zoepp`,
    `DESCRIPTION:${WEBINAR.titel}${WEBINAR.zoomLink ? `\\nZugang: ${WEBINAR.zoomLink}` : ""}`,
    ...(WEBINAR.zoomLink ? [`URL:${WEBINAR.zoomLink}`, `LOCATION:${WEBINAR.zoomLink}`] : []),
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
