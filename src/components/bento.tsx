import type { CSSProperties } from "react";
import { Zaehler } from "@/components/zaehler";
import { IcBolt, IcCalendar, IcCheck, IcClock, IcHandshake, IcUsers } from "@/components/icons";

// Bento „So fühlt sich Vertrieb an“: helle Karten mit großer Grafik, goldene Hauptkarte in der Mitte
// (Aufbau wie Vertriebskader/Litschi). Alle Beträge sind als Beispiel gekennzeichnet.
const POSTEN = [
  { t: "Glasfaser", n: 24, je: 180 },
  { t: "Strom & Gas", n: 12, je: 160 },
  { t: "Photovoltaik", n: 3, je: 2000 },
];
const SUMME = POSTEN.reduce((s, p) => s + p.n * p.je, 0);
const eur = (n: number) => `${n.toLocaleString("de-DE")} €`;
const v = (o: Record<string, string | number>) => o as CSSProperties;

export function Bento() {
  return (
    <div className="bx">
      <article className="bx__k bx__k--tacho" data-reveal>
        <div className="bx__bild">
          <svg className="tacho" viewBox="0 0 280 168" aria-hidden="true">
            <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stopColor="#f7e3ae" /><stop offset=".6" stopColor="#e2ab3d" /><stop offset="1" stopColor="#9a6c16" /></linearGradient></defs>
            <path d="M30 144a110 110 0 0 1 220 0" className="tacho__spur" pathLength={100} />
            <path d="M30 144a110 110 0 0 1 220 0" className="tacho__wert" pathLength={100} stroke="url(#tg)" />
            {Array.from({ length: 11 }).map((_, i) => <line key={i} x1="58" x2={i % 5 ? 64 : 70} y1="144" y2="144" transform={`rotate(${i * 18} 140 144)`} />)}
            <g className="tacho__nadel"><path d="M140 138 50 144l90 6z" /></g>
            <circle cx="140" cy="144" r="11" />
          </svg>
          <span className="bx__chip bx__chip--1"><IcBolt />Kein Deckel</span>
        </div>
        <h3>Nach oben offen</h3>
        <p>Kein Chef, der dein Gehalt festlegt. Wer mehr abschließt, verdient mehr. Auch über 10.000 € hinaus.</p>
      </article>

      <article className="bx__k bx__k--gold" data-reveal style={v({ "--d": "90ms" })}>
        <h3>Jeder Abschluss steht drauf.</h3>
        <p>Deine Abrechnung, Vertrag für Vertrag.</p>
        <div className="bx__buehne">
          <div className="bx__stapel">
          <div className="bx__blatt bx__blatt--h2" aria-hidden="true" />
          <div className="bx__blatt bx__blatt--h1" aria-hidden="true" />
          <div className="bx__blatt">
            <div className="bx__blattkopf"><b>Provisionsabrechnung</b><em>Beispiel</em></div>
            <ul>
              {POSTEN.map((p, i) => (
                <li key={p.t} style={v({ "--i": i })}><i><IcCheck /></i><span><b>{p.t}</b><small>{p.n} × {eur(p.je)}</small></span><strong>{eur(p.n * p.je)}</strong></li>
              ))}
            </ul>
            <div className="bx__summe"><small>Dein Monat</small><b><Zaehler wert={SUMME} nach=" €" /></b></div>
          </div>
          </div>
          <div className="bx__push"><i><IcCheck /></i><span><b>Abschluss bestätigt</b><small>PV-Anlage · Beispiel</small></span><strong>+{eur(2000)}</strong></div>
        </div>
      </article>

      <article className="bx__k" data-reveal style={v({ "--d": "180ms" })}>
        <div className="bx__bild bx__bild--stufen" aria-hidden="true">
          {["Start", "Profi", "Teamleiter", "Eigenes Team"].map((t, i) => (
            <div key={t} className="bx__stufe" style={v({ "--i": i })}><span>{t}</span><i /></div>
          ))}
        </div>
        <h3>Aufstieg nach Leistung</h3>
        <p>Nicht nach Jahren im Betrieb. Wer liefert und andere mitzieht, baut sein eigenes Team auf.</p>
      </article>

      <article className="bx__k" data-reveal style={v({ "--d": "60ms" })}>
        <div className="bx__bild">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bx__objekt" src="/premium/kalender.webp" alt="" width={384} height={384} loading="lazy" />
          <span className="bx__chip bx__chip--1"><IcClock />Dein Gebiet, deine Route</span>
          <span className="bx__chip bx__chip--2"><IcCalendar />Do, 17:30 · Termin</span>
        </div>
        <h3>Du planst deine Woche</h3>
        <p>Kein starrer Schichtplan. Du legst deine Termine so, dass sie zu deinen Kunden und zu dir passen.</p>
      </article>

      <article className="bx__k" data-reveal style={v({ "--d": "240ms" })}>
        <div className="bx__bild">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bx__objekt" src="/premium/handschlag.webp" alt="" width={384} height={384} loading="lazy" />
          <span className="bx__chip bx__chip--1"><IcUsers />Tag 1: Mitlaufen</span>
          <span className="bx__chip bx__chip--2"><IcHandshake />Dann: erster Abschluss</span>
        </div>
        <h3>Ein Team, das dich mitzieht</h3>
        <p>Du stehst nicht allein vor der Tür. Erfahrene Leute nehmen dich mit und zeigen dir, wie es geht.</p>
      </article>
    </div>
  );
}
