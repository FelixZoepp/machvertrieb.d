import type { Metadata } from "next";
import Link from "next/link";
import { KalenderKnopf } from "@/components/webinar";
import { IcCalendar, IcCheck, IcPhone, IcPlay } from "@/components/icons";
import { WEBINAR, terminText } from "@/lib/webinar";

export const metadata: Metadata = { title: "Du bist dabei", robots: { index: false, follow: false } };

export default async function WebinarDanke({ searchParams }: { searchParams: Promise<{ n?: string }> }) {
  const { n } = await searchParams;
  const name = (n ?? "").replace(/[<>]/g, "").slice(0, 40);
  const t = terminText();
  return (
    <div className="wb">
      <span className="wb-blob wb-blob--1" aria-hidden />
      <div className="wb-danke">
        <div className="wb-danke__haken"><IcCheck /></div>
        <h1>{name ? `Stark, ${name}.` : "Stark."} <span className="serif">Du bist dabei.</span></h1>
        <p className="wb-lead">Dein Platz im Karriere-Webinar ist gesichert. Wir rufen dich vorher kurz an, damit du den Zugang sicher hast.</p>
        <div className="wb-danke__karte">
          <div className="wb-danke__zeile"><IcPlay />{WEBINAR.titel}</div>
          <div className="wb-danke__zeile"><IcCalendar />{t ? `Live am ${t.tag} um ${t.uhr} · ${WEBINAR.dauerMin} Minuten` : "Den genauen Termin sagen wir dir im Telefonat."}</div>
          <div className="wb-danke__zeile"><IcPhone />Halte dein Handy in der Nähe – wir melden uns persönlich.</div>
        </div>
        <div className="wb-danke__knoepfe">
          {WEBINAR.zoomLink && (
            <a href={WEBINAR.zoomLink} target="_blank" rel="noopener noreferrer" className="btn btn--brand">Zum Webinar-Raum (Zoom)</a>
          )}
          {t && <KalenderKnopf />}
          <Link href="/" className="btn btn--ghost">Mehr über machvertrieb.de</Link>
        </div>
      </div>
    </div>
  );
}
