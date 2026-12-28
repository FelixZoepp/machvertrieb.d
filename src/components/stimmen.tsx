"use client";
import { useRef, useState } from "react";
import { STIMMEN, stimme, type Stimme } from "@/lib/stimmen";

const dauer = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Das Video lädt erst beim Antippen. Startet eins, halten alle anderen an.
function StimmeVideo({ s }: { s: Stimme }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [an, setAn] = useState(false);
  return (
    <div className="st__video">
      <video ref={ref} src={`/video/stimmen/${s.id}.mp4`} poster={`/img/stimmen/${s.id}.webp`} controls={an} playsInline preload="none" aria-label={`Video: ${s.name}, ${s.firma}`}
        onPlay={(e) => { setAn(true); document.querySelectorAll<HTMLVideoElement>(".st__video video").forEach((v) => { if (v !== e.currentTarget) v.pause(); }); }} />
      {!an && (
        <button type="button" onClick={() => { setAn(true); ref.current?.play().catch(() => {}); }} aria-label={`Video von ${s.name} ansehen, ${dauer(s.sekunden)} Minuten`}>
          <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7Z" /></svg></i>
          <span aria-hidden="true">{dauer(s.sekunden)}</span>
        </button>
      )}
    </div>
  );
}

function VorherNachher({ s }: { s: Stimme }) {
  return <dl className="st__vn"><div><dt>Vorher</dt><dd>{s.vorher}</dd></div><div className="nachher"><dt>Nachher</dt><dd>{s.nachher}</dd></div></dl>;
}

export function Stimmen() {
  return (
    <>
      <ul className="st">
        {STIMMEN.map((s) => (
          <li key={s.id}>
            <StimmeVideo s={s} />
            <div className="st__text"><h3>{s.name}<small>{s.firma}</small></h3><VorherNachher s={s} /><p>„{s.zitat}“</p></div>
          </li>
        ))}
      </ul>
      <p className="st__hinweis">Berater aus Teams, die mit unserem System arbeiten. Persönliche Ergebnisse aus den Videos, keine Verdienstzusage. Was du verdienst, hängt von Provision, Einsatz und Abschlüssen ab.</p>
    </>
  );
}

/** Eine einzelne Stimme zwischen den Fragen */
export function StimmeKlein({ id }: { id: string }) {
  const s = stimme(id);
  return (
    <aside className="st-klein" aria-label={`Erfahrung von ${s.name}`}>
      <StimmeVideo s={s} />
      <div className="st__text"><h2>{s.name}<small>{s.firma}</small></h2><VorherNachher s={s} /></div>
      <p className="st__hinweis">Persönliches Ergebnis, keine Verdienstzusage.</p>
    </aside>
  );
}
