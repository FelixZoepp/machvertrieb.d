import type { CSSProperties } from "react";
import { IcBell, IcBriefcase, IcCalendar, IcCheck, IcClock, IcFile, IcHome, IcPhone, IcPin, IcPlay, IcShield, IcStar, IcUser, IcUsers, IcWallet, IcX } from "@/components/icons";

// Eigene, animierte Grafiken statt wiederkehrender 3D-Symbole. Jede Szene kommt auf der Seite genau einmal vor.
// Namen, Zeiten und Beträge sind Beispiele.
const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ===== Problem (graue Welt) ===== */
export function SzGehalt() {
  return (
    <div className="sz sz-gehalt" aria-hidden="true">
      <div className="sz-gehalt__deckel"><span>Dein Deckel</span></div>
      {["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul"].map((m, i) => <div key={m} style={v({ "--i": i })}><i /><small>{m}</small></div>)}
    </div>
  );
}
export function SzSchicht() {
  const plan = ["F", "F", "S", "S", "N", "N", "", "S", "S", "F", "", "F", "S", "S"];
  return (
    <div className="sz sz-schicht" aria-hidden="true">
      {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((t) => <small key={t}>{t}</small>)}
      {plan.map((p, i) => <i key={i} style={v({ "--i": i })} data-p={p}>{p || "–"}</i>)}
    </div>
  );
}
export function SzAnzeigen() {
  return (
    <div className="sz sz-anzeigen" aria-hidden="true">
      {["Top-Verdienst!!!", "Sofort starten!", "Quereinsteiger (m/w/d)", "Dein Traumjob?"].map((t, i) => (
        <div key={t} style={v({ "--i": i })}><b>{t}</b><span /><span /></div>
      ))}
      <em>?</em>
    </div>
  );
}
export function SzVertroestet() {
  return (
    <div className="sz sz-chat" aria-hidden="true">
      <p className="ich" style={v({ "--i": 0 })}>Wann kommt meine Provision?</p>
      <p style={v({ "--i": 1 })}>Nächste Woche, versprochen.</p>
      <p className="ich" style={v({ "--i": 2 })}>Das war letzte Woche auch schon so …</p>
      <p className="tippt" style={v({ "--i": 3 })}><i /><i /><i /></p>
    </div>
  );
}

/* ===== Traum (goldene Welt) ===== */
export function SzKurve() {
  return (
    <div className="sz sz-kurve" aria-hidden="true">
      <svg viewBox="0 0 520 220" preserveAspectRatio="none">
        <defs><linearGradient id="kf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f3d58b" stopOpacity=".55" /><stop offset="1" stopColor="#f3d58b" stopOpacity="0" /></linearGradient></defs>
        <path className="flaeche" d="M0 196C70 190 96 176 150 168s78-6 130-44 70-40 118-58 70-38 122-52V220H0Z" fill="url(#kf)" />
        <path className="linie" pathLength={100} d="M0 196C70 190 96 176 150 168s78-6 130-44 70-40 118-58 70-38 122-52" />
      </svg>
      <span className="sz-kurve__marke"><IcStar />Dein bester Monat</span>
    </div>
  );
}
export function SzZiele() {
  return (
    <ul className="sz sz-ziele" aria-hidden="true">
      {([["porsche", "Eigenes Auto", 100, "50% 78%"], ["penthouse", "Eigene Wohnung", 72, "50% 70%"], ["malediven", "Urlaub ohne Rechnen", 46, "60% 45%"]] as const).map(([bild, t, p, pos], i) => (
        <li key={t} style={v({ "--i": i, "--w": `${p}%` })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/ziele/${bild}.webp`} alt="" loading="lazy" style={{ objectPosition: pos }} />
          <div><b>{t}</b><span><u /></span></div>{p === 100 && <em><IcCheck /></em>}
        </li>
      ))}
    </ul>
  );
}
export function SzTeam() {
  return (
    <div className="sz sz-team" aria-hidden="true">
      {[["ivan", "gueney", "noah"], ["juergen", "tim", "marvin", "malte"]].map((g, r) => (
        <div key={r} className={`ring ring--${r + 1}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {g.map((n, k) => <i key={n}><b><img src={`/img/stimmen/${n}-kopf.webp`} alt="" width={96} height={96} loading="lazy" style={v({ "--i": k + r * 3 })} /></b></i>)}
        </div>
      ))}
      <strong>Du</strong>
    </div>
  );
}

/* ===== Vertriebsarten ===== */
export function SzStrasse() {
  return (
    <div className="sz sz-strasse" aria-hidden="true">
      <svg viewBox="0 0 520 400">
        <path className="weg" d="M40 340C110 330 90 250 170 246s110 40 170 4 40-120 140-150" />
        <path className="weg-aktiv" pathLength={100} d="M40 340C110 330 90 250 170 246s110 40 170 4 40-120 140-150" />
      </svg>
      {[[14, 62, "ja"], [32, 43, ""], [49, 68, "ja"], [63, 42, "ja"], [82, 30, ""]].map(([x, y, a], i) => (
        <span key={i} className={a ? "haus haus--ja" : "haus"} style={v({ left: `${x}%`, top: `${y}%`, "--i": i })}><IcHome />{a && <u><IcCheck /></u>}</span>
      ))}
      <div className="sz__karte"><IcPin /><div><b>Dein Gebiet heute</b><small>3 von 5 Haushalten überzeugt · Beispiel</small></div></div>
    </div>
  );
}
export function SzTermine() {
  return (
    <div className="sz sz-termine" aria-hidden="true">
      <div className="sz-termine__kopf"><IcCalendar /><b>Donnerstag</b><small>Beispiel</small></div>
      {[["10:00", "Familie Berger", "PV-Beratung", 1], ["14:30", "Herr Yilmaz", "Speicher", 1], ["17:30", "Frau Lorenz", "PV-Beratung", 0]].map(([z, n, a, ok], i) => (
        <div key={z} className={ok ? "zeile fertig" : "zeile"} style={v({ "--i": i })}><time>{z}</time><div><b>{n}</b><small>{a}</small></div><em>{ok ? <><IcCheck />Abschluss</> : <><IcClock />Gleich</>}</em></div>
      ))}
    </div>
  );
}
export function SzUebergabe() {
  return (
    <div className="sz sz-uebergabe" aria-hidden="true">
      <div className="knoten"><i><IcUser /></i><b>Interessent</b></div>
      <div className="bahn"><u /><u /><u /></div>
      <div className="knoten knoten--du"><i>Du</i><b>Termin machen</b></div>
      <div className="bahn"><u /><u /><u /></div>
      <div className="knoten"><i><IcBriefcase /></i><b>Berater</b></div>
      <div className="sz__karte"><IcWallet /><div><b>Termin steht</b><small>Dein fester Betrag ist drin</small></div></div>
    </div>
  );
}
export function SzTelefon() {
  return (
    <div className="sz sz-telefon" aria-hidden="true">
      <div className="puls"><IcPhone /></div>
      <b>Im Gespräch</b><small>Frau Sommer · 04:12</small>
      <div className="welle">{Array.from({ length: 27 }).map((_, i) => <i key={i} style={v({ "--h": `${18 + ((i * 37) % 62)}%`, "--i": i })} />)}</div>
    </div>
  );
}
export function SzSchutz() {
  return (
    <div className="sz sz-schutz" aria-hidden="true">
      <div className="mappe mappe--3" /><div className="mappe mappe--2" />
      <div className="mappe"><header><IcShield /><b>Familie Neumann</b></header>
        {["Haftpflicht", "Altersvorsorge", "Berufsunfähigkeit"].map((t, i) => <p key={t} style={v({ "--i": i })}><IcFile />{t}<em><IcCheck /></em></p>)}
      </div>
    </div>
  );
}
export function SzBaum() {
  return (
    <div className="sz sz-baum" aria-hidden="true">
      <svg viewBox="0 0 520 400"><path pathLength={100} d="M260 96V170M260 170H110V214M260 170V214M260 170H410V214M110 262V320M410 262V320M260 262V320" /></svg>
      <span style={v({ left: "50%", top: "17%", "--i": 0 })} className="chef">Du</span>
      {[[21, 59, "MK"], [50, 59, "AL"], [79, 59, "TB"], [21, 86, "+1"], [50, 86, "+3"], [79, 86, "+2"]].map(([x, y, n], i) => <span key={i} style={v({ left: `${x}%`, top: `${y}%`, "--i": i + 1 })}>{n}</span>)}
    </div>
  );
}

/* ===== Ablauf ===== */
export function SzFrage() {
  return (
    <div className="sz sz-frage" aria-hidden="true">
      <div className="balken"><u /></div><b>Wie willst du arbeiten?</b>
      {["Viele Kunden, jede Woche Geld", "Wenige Kunden, große Provision", "Zeig mir beides"].map((t, i) => <p key={t} style={v({ "--i": i })}><i><IcCheck /></i>{t}</p>)}
    </div>
  );
}
export function SzAnruf() {
  return (
    <div className="sz sz-anruf" aria-hidden="true">
      <div className="bild">M</div><b>machvertrieb.de</b><small>ruft an …</small>
      <div className="tasten"><i><IcX /></i><i className="an"><IcPhone /></i></div>
    </div>
  );
}
export function SzVideo() {
  return (
    <div className="sz sz-video" aria-hidden="true">
      <div className="schirm"><i><IcPlay /></i><span><u /></span></div>
      {["Mindset", "Das erste Gespräch", "Einwände"].map((t, i) => <p key={t} style={v({ "--i": i })}><i><IcCheck /></i>{t}</p>)}
    </div>
  );
}
export function SzAngebote() {
  return (
    <div className="sz sz-angebote" aria-hidden="true">
      {["Solar-Team", "Glasfaser-Team", "Energie-Team"].map((t, i) => <div key={t} style={v({ "--i": i })}><IcUsers /><b>{t}</b></div>)}
      <p><IcBell />Probetag: Do, 10 Uhr</p>
    </div>
  );
}
