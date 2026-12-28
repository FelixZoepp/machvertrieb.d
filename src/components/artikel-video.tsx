"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { ArtikelVideo as Daten } from "@/lib/wissen";
import { Pfeil } from "./icons";

export const zeit = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Das Video lädt erst beim Antippen (kein Datenverbrauch vorher). Kapitel springen direkt an die Stelle.
export function ArtikelVideo({ v }: { v: Daten }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [an, setAn] = useState(false);
  const [jetzt, setJetzt] = useState(-1);

  function spiele(t?: number) {
    const el = ref.current;
    if (!el) return;
    setAn(true);
    if (t !== undefined) {
      if (el.readyState >= 1) el.currentTime = t;
      else el.addEventListener("loadedmetadata", () => { el.currentTime = t; }, { once: true });
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    el.play().catch(() => {});
  }

  return (
    <section className="av" aria-label="Video zum Artikel">
      <div className="av__bild">
        <video ref={ref} src={v.src} poster={v.bild} controls={an} playsInline preload="none" aria-label={v.titel}
          onPlay={() => setAn(true)}
          onTimeUpdate={(e) => { const t = e.currentTarget.currentTime + 0.3; setJetzt(v.kapitel.reduce((x, k, i) => (t >= k.t ? i : x), -1)); }} />
        {!an && <button type="button" className="av__start" onClick={() => spiele()}><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7Z" /></svg></i><span>Video ansehen · {zeit(v.sekunden)} Min.</span></button>}
      </div>
      <div className="av__cta">
        <div><b>Willst du das auch?</b><span>Wir prüfen kostenlos, welche Vertriebe in deiner Region zu dir passen.</span></div>
        <Link href="/bewerben?von=video-10000" className="btn btn--gold">Kostenlos eintragen <Pfeil /></Link>
      </div>
      <p className="av__hinweis">Alle Beträge im Video sind Beispiele und persönliche Erfahrungen, keine Verdienstzusage.</p>
      <details className="av__kapitel" open>
        <summary>Kapitel im Video</summary>
        <ol>{v.kapitel.map((k, i) => <li key={k.t}><button type="button" aria-current={jetzt === i ? "true" : undefined} onClick={() => spiele(k.t)}><time>{zeit(k.t)}</time>{k.text}</button></li>)}</ol>
      </details>
    </section>
  );
}
