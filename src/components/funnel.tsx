"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BETRAEGE, BRANCHEN, DETAILS, MOTIVE, eur, rechne, type BrancheId, type Motiv } from "@/lib/funnel";
import { LogoLeiste } from "./logo-leiste";
import { fotoVerkleinern } from "@/lib/foto";
import { leseTracking } from "./tracking";
import { Stimmen, StimmeKlein } from "./stimmen";
import { Zaehler } from "./zaehler";
import { Pfeil, IcBolt, IcBriefcase, IcCalendar, IcCar, IcCheck, IcClock, IcFile, IcLayers, IcLock, IcPhone, IcPin, IcShield, IcSignal, IcSpark, IcTarget, IcTrophy, IcUser, IcWallet } from "./icons";

const SCHRITTE = ["motiv", "detail", "antwort", "rolle", "erfahrung", "stunden", "selbststaendig", "mobilitaet", "start", "alter", "ort", "foto", "kontakt"] as const;
type Schritt = (typeof SCHRITTE)[number];
type Wahl = { v: string; label: string; ic: React.ReactNode; hint?: string };

const ROLLEN: Wahl[] = [
  { v: "Feste Termine bekommen und abschließen", label: "Termine bekommen und abschließen", ic: <IcTarget />, hint: "Du konzentrierst dich aufs Beraten" },
  { v: "Kunden selbst ansprechen und abschließen", label: "Kunden selbst ansprechen und abschließen", ic: <IcBolt />, hint: "Zum Beispiel an der Haustür, alles in deiner Hand" },
  { v: "Interessenten finden, ohne zu verkaufen", label: "Interessenten finden, ohne zu verkaufen", ic: <IcSignal />, hint: "Ideal zum Reinkommen" },
  { v: "Am Telefon verkaufen", label: "Am Telefon verkaufen", ic: <IcPhone />, hint: "Im Büro, nicht von zu Hause" },
  { v: "Noch offen", label: "Weiß ich noch nicht", ic: <IcLayers />, hint: "Finden wir zusammen raus" },
];
const ERFAHRUNG: (Wahl & { jahre: number })[] = [
  { v: "Keine, Quereinsteiger", label: "Keine, ich steige quer ein", ic: <IcSpark />, jahre: 0 },
  { v: "Weniger als 1 Jahr", label: "Weniger als 1 Jahr", ic: <IcBolt />, jahre: 1 },
  { v: "1 bis 3 Jahre", label: "1 bis 3 Jahre", ic: <IcBriefcase />, jahre: 2 },
  { v: "Mehr als 3 Jahre", label: "Mehr als 3 Jahre", ic: <IcTrophy />, jahre: 4 },
];
// Unter 40 Stunden vermitteln wir nicht: Der Funnel endet dort, es werden keine Daten gespeichert.
const MINDEST_STUNDEN = 40;
const STUNDEN: Wahl[] = [
  { v: "20", label: "20 Stunden", ic: <IcClock /> },
  { v: "30", label: "30 Stunden", ic: <IcClock /> },
  { v: "40", label: "40 Stunden", ic: <IcBriefcase /> },
  { v: "50", label: "50 Stunden und mehr", ic: <IcBolt /> },
];
// Die Texte (v) liest der Innendienst und die Vorbelegung im Anrufbogen („Ja“/„Nein“, „vorhanden“): nicht umbenennen.
const SELBST: (Wahl & { modell: "selbststaendig" | "angestellt" | "offen" })[] = [
  { v: "Ja, Gewerbe vorhanden", label: "Ja, ich habe schon ein Gewerbe", ic: <IcCheck />, modell: "selbststaendig" },
  { v: "Ja, meldet Gewerbe an", label: "Ja, ich melde eins an", ic: <IcFile />, modell: "selbststaendig" },
  { v: "Unsicher, bitte erklären", label: "Ich bin unsicher, erklärt es mir", ic: <IcLayers />, modell: "offen" },
  { v: "Nein, nur Festanstellung", label: "Nein, nur Festanstellung", ic: <IcBriefcase />, modell: "angestellt" },
];
const MOBIL: Wahl[] = [
  { v: "Führerschein und eigenes Auto", label: "Ja, und ein eigenes Auto", ic: <IcCar /> },
  { v: "Führerschein, kein Auto", label: "Ja, aber kein Auto", ic: <IcFile /> },
  { v: "Kein Führerschein", label: "Nein, noch nicht", ic: <IcPin /> },
];
const START: (Wahl & { tage: number })[] = [
  { v: "Sofort", label: "Sofort", ic: <IcBolt />, tage: 0 },
  { v: "In 2 bis 4 Wochen", label: "In 2 bis 4 Wochen", ic: <IcCalendar />, tage: 14 },
  { v: "In 1 bis 3 Monaten", label: "In 1 bis 3 Monaten", ic: <IcCalendar />, tage: 30 },
];
const UMKREIS = [["15", "15 km"], ["30", "30 km"], ["50", "50 km"], ["100", "100 km"], ["999", "Ganz Deutschland"]];
const ZEITEN = ["Jederzeit", "Vormittags", "Nachmittags", "Abends"];

type Antworten = Partial<Record<"detail" | "rolle" | "erfahrung" | "stunden" | "selbststaendig" | "mobilitaet" | "start", string>>;
type Kontakt = { vorname: string; nachname: string; telefon: string; email: string; website: string };

const melde = (event: string, daten: Record<string, unknown> = {}) => {
  try { (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, ...daten }); } catch {}
};

export function Funnel({ stelle, stelleTitel }: { stelle?: string; stelleTitel?: string }) {
  const [n, setN] = useState(0);
  const [motiv, setMotiv] = useState<Motiv>("geld");
  const [ziel, setZiel] = useState<number | null>(null);
  const [branche, setBranche] = useState<BrancheId>("pv");
  const [offen, setOffen] = useState(false);
  const [a, setA] = useState<Antworten>({});
  const [zuWenig, setZuWenig] = useState(false);
  const [alter, setAlter] = useState(25);
  const [plz, setPlz] = useState("");
  const [umkreis, setUmkreis] = useState("30");
  const [zeit, setZeit] = useState("Jederzeit");
  const [k, setK] = useState<Kontakt>({ vorname: "", nachname: "", telefon: "", email: "", website: "" });
  const [foto, setFoto] = useState<string | null>(null);
  const [fotoFehler, setFotoFehler] = useState(false);
  const [ok, setOk] = useState(false);
  const [versucht, setVersucht] = useState(false);
  const [status, setStatus] = useState<"offen" | "sendet" | "fertig" | "fehler">("offen");
  const kopf = useRef<HTMLHeadingElement>(null);
  const gesperrt = useRef(false);
  const s: Schritt = SCHRITTE[n];

  // Zurück-Taste des Handys geht eine Frage zurück statt von der Seite weg
  useEffect(() => {
    const zurueck = (e: PopStateEvent) => { setZuWenig(false); setN(typeof e.state?.mv === "number" ? e.state.mv : 0); };
    window.addEventListener("popstate", zurueck);
    return () => window.removeEventListener("popstate", zurueck);
  }, []);
  useEffect(() => {
    gesperrt.current = false;
    if (n === 0) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    kopf.current?.focus({ preventScroll: true });
  }, [n, status]);

  function weiter() {
    const z = Math.min(n + 1, SCHRITTE.length - 1);
    window.history.pushState({ ...window.history.state, mv: z }, "");
    melde("funnel_schritt", { schritt: SCHRITTE[z], nummer: z + 1 });
    setN(z);
  }
  // Kurz zeigen, was gewählt wurde, dann weiter. Doppeltippen überspringt keine Frage.
  function danach(setzen: () => void) {
    if (gesperrt.current) return;
    gesperrt.current = true;
    setzen();
    window.setTimeout(weiter, 180);
  }
  const nimm = (id: keyof Antworten, v: string) => danach(() => setA((x) => ({ ...x, [id]: v })));

  const fehler = useMemo(() => {
    const f: Partial<Record<keyof Kontakt | "ok", string>> = {};
    if (k.vorname.trim().length < 2) f.vorname = "Bitte gib deinen Vornamen an.";
    if (k.nachname.trim().length < 2) f.nachname = "Bitte gib deinen Nachnamen an.";
    if (k.telefon.replace(/\D/g, "").length < 6) f.telefon = "Bitte gib eine Nummer an, unter der wir dich erreichen.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(k.email.trim())) f.email = "Bitte gib eine gültige E-Mail-Adresse an.";
    if (!ok) f.ok = "Bitte bestätige kurz das Häkchen.";
    return f;
  }, [k, ok]);

  const b = BRANCHEN.find((x) => x.id === branche)!;
  const r = ziel ? rechne(ziel, branche) : null;
  const motivText = MOTIVE.find((m) => m.v === motiv)!.label;
  const neu = a.erfahrung === ERFAHRUNG[0].v;

  async function absenden() {
    setVersucht(true);
    if (Object.keys(fehler).length) {
      const erstes = (["vorname", "nachname", "telefon", "email"] as const).find((x) => fehler[x]);
      if (erstes) document.getElementById(erstes)?.focus();
      return;
    }
    setStatus("sendet");
    const tage = START.find((x) => x.v === a.start)?.tage ?? 0;
    const d = new Date();
    d.setDate(d.getDate() + tage);
    // Lesbare Antworten: genau so sieht sie das Team im Vertriebskader beim Anruf
    const quiz = {
      wichtig: motivText,
      ...(motiv === "geld" ? { wunschverdienst: ziel ? `${eur(ziel)} im Monat` : null } : { genauer: a.detail ?? null }),
      branche: offen ? "Offen für alles" : b.label,
      arbeitsweise: a.rolle ?? null,
      erfahrung: a.erfahrung ?? null,
      stunden_pro_woche: Number(a.stunden) || null,
      selbststaendig: a.selbststaendig ?? null,
      alter,
      fuehrerschein_auto: a.mobilitaet ?? null,
      start: a.start ?? null,
      am_besten_erreichbar: zeit,
      umkreis_km: Number(umkreis),
      stelle: stelle ?? null,
      stelle_titel: stelleTitel ?? null,
    };
    try {
      const antwort = await fetch("/api/bewerbung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vorname: k.vorname.trim(), nachname: k.nachname.trim(), telefon: k.telefon.trim(), email: k.email.trim(), website: k.website,
          plz, umkreis_km: Number(umkreis),
          erfahrung_jahre: ERFAHRUNG.find((x) => x.v === a.erfahrung)?.jahre ?? 0,
          wunsch_branchen: offen ? [] : [b.slug],
          arbeitsmodell: SELBST.find((x) => x.v === a.selbststaendig)?.modell ?? null,
          fuehrerschein: (a.mobilitaet ?? "").startsWith("Führerschein"),
          verfuegbar_ab: d.toISOString().slice(0, 10),
          einwilligung: ok, foto, stelle: stelle ?? null, quiz, tracking: leseTracking(),
          seite: window.location.pathname + window.location.search,
        }),
      });
      if (!antwort.ok) throw new Error(String(antwort.status));
      setStatus("fertig");
      melde("bewerbung_abgeschickt");
    } catch {
      setStatus("fehler");
    }
  }

  if (status === "fertig") {
    return (
      <div className="fu wrap"><div className="fu__karte danke">
        <div className="danke__haken"><IcCheck /></div>
        <h1 ref={kopf} tabIndex={-1}>Stark, {k.vorname.trim()}. Deine Bewerbung ist da.</h1>
        <p className="fu__hilfe">{motiv === "geld" && ziel ? <>Dein Ziel: <b>{eur(ziel)} im Monat</b>. Darüber sprechen wir als Erstes.</> : <>Dir ist wichtig: <b>{motivText}</b>. Darüber sprechen wir als Erstes.</>}</p>
        <Ablauf />
        <p className="fu__klein">Wir rufen dich in den nächsten Tagen an. Halte dein Handy in der Nähe, auch bei unbekannten Nummern.</p>
        <Link className="btn btn--ghost" href="/wissen/probetag-im-vertrieb">So läuft ein Probetag ab</Link>
      </div></div>
    );
  }

  const motivFrage = (id: string, titel: "h1" | "h2") => {
    const T = titel;
    return (
      <div className="fu__motiv" id={id}>
        <T ref={titel === "h1" ? kopf : undefined}>Was ist dir in deinem neuen Job am wichtigsten?</T>
        <div className="fu__kacheln">
          {MOTIVE.map((m) => (
            <button key={m.v} type="button" onClick={() => danach(() => { setMotiv(m.v); setA({}); setZiel(null); setOffen(false); })}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.bild} alt="" width={560} height={400} loading={titel === "h1" ? "eager" : "lazy"} />
              <span>{m.label}<Pfeil /></span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  if (s === "motiv") {
    return (
      <div className="fu fu--start">
        <div className="wrap fu__buehne">
          <p className="fu__marke">Für Quereinsteiger &amp; Vertriebler · 2 Minuten · ohne Lebenslauf</p>
          {motivFrage("frage", "h1")}
          <div className="fu__vertrauen"><span><IcShield />Geprüfte Partner</span><span><IcWallet />Für dich kostenlos</span><span><IcLock />Anonym vorgestellt</span></div>
          {stelleTitel && <div className="stelle-hinweis">Du interessierst dich für: {stelleTitel}</div>}
        </div>
        <LogoLeiste />
        <div className="wrap fu__lang">
          <h2>Ein Fragebogen. <span className="b">Mehrere Vertriebe.</span></h2>
          <div className="fu__gruende">
            <article><i><IcWallet /></i><h3>Du kennst die Zahlen vorher</h3><p>Du weißt vor dem Start, wofür du wie viel bekommst. Im Fragebogen rechnen wir dir vor, wie dein Wunschverdienst zustande kommen kann.</p></article>
            <article><i><IcSpark /></i><h3>Du wirst vorbereitet</h3><p>Mit unserer kostenlosen Masterclass lernst du das richtige Mindset und wie du im Gespräch überzeugst, bevor es losgeht.</p></article>
            <article><i><IcTarget /></i><h3>Du testest erst</h3><p>Beim Probetag schaust du dir Team und Arbeit an. Danach entscheidest du, nicht andersrum.</p></article>
          </div>
          <h2 id="erfahrungen">Vorher im alten Job. <span className="b">Heute im Vertrieb.</span></h2>
          <Stimmen />
          <div className="fu__felix">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/laufbahn/heute.jpg" alt="Felix Zoepp" loading="lazy" />
            <div><h2>Schlechte Noten. Kein Plan. Dann Vertrieb.</h2><p>Felix hat verkaufen gelernt und im dritten Monat zum ersten Mal 10.000 € verdient. Heute arbeiten über 100 Vertriebe mit seinem System. Mit machvertrieb.de gibt er diese Chance weiter.</p><small>Das ist Felix&apos; Weg, kein Einkommensversprechen.</small></div>
          </div>
          <div className="fu__zweitfrage">{motivFrage("frage-2", "h2")}</div>
          <h2>Kurz beantwortet</h2>
          <div className="fu__faq">
            <details><summary>Brauche ich Erfahrung?</summary><p>Nein. Viele unserer Partner suchen ausdrücklich Quereinsteiger, zum Beispiel aus Gastro, Handwerk, Einzelhandel oder Pflege.</p></details>
            <details><summary>Bin ich angestellt oder selbstständig?</summary><p>Meistens selbstständig als Handelsvertreter auf Provision. Wir erklären dir am Telefon, was das für dich bedeutet, bevor du dich entscheidest.</p></details>
            <details><summary>Kostet mich das etwas?</summary><p>Nein. Fragebogen, Telefonat, Vorbereitung und Vermittlung sind für dich komplett kostenlos.</p></details>
            <details><summary>Erfährt mein Chef davon?</summary><p>Nein. Dein Profil geht zuerst ohne Namen und Kontaktdaten an passende Partner.</p></details>
            <details><summary>Wie geht es danach weiter?</summary><p>Wir rufen dich an, lernen dich kennen und suchen die Vertriebe raus, die zu dir passen.</p></details>
          </div>
          <a className="btn btn--brand" href="#frage">Jetzt starten <Pfeil /></a>
        </div>
      </div>
    );
  }

  const wahl = (id: keyof Antworten, liste: Wahl[]) => (
    <div className="optionen">
      {liste.map((o) => (
        <button key={o.v} type="button" className="option" aria-pressed={a[id] === o.v} onClick={() => nimm(id, o.v)}>
          <span className="option__emoji" aria-hidden="true">{o.ic}</span><span>{o.label}{o.hint && <small>{o.hint}</small>}</span>
        </button>
      ))}
    </div>
  );
  const H = (t: string, hilfe?: string) => <><h1 ref={kopf} tabIndex={-1}>{t}</h1>{hilfe && <p className="fu__hilfe">{hilfe}</p>}</>;
  const nimmBranche = (id: BrancheId | null) => danach(() => { setOffen(id === null); if (id) setBranche(id); });
  const det = motiv === "geld" ? null : DETAILS[motiv];
  const gewaehlt = det?.optionen.find((o) => o.v === a.detail) ?? det?.optionen[0];

  return (
    <div className="fu wrap">
      <div className="fu__top">
        <button type="button" onClick={() => window.history.back()}>← Zurück</button>
        <div className="quiz__fortschritt" role="progressbar" aria-valuenow={n + 1} aria-valuemin={1} aria-valuemax={SCHRITTE.length} aria-label="Fortschritt"><div style={{ width: `${((n + 1) / SCHRITTE.length) * 100}%` }} /></div>
        <span>{n + 1}/{SCHRITTE.length}</span>
      </div>
      <div className="fu__karte" key={s}>
        {s === "detail" && motiv === "geld" && <>
          {H("Wie viel willst du im Monat verdienen?", "Sei ehrlich zu dir. Wir rechnen dir gleich vor, was dafür nötig ist.")}
          <div className="fu__betraege">
            {BETRAEGE.map((x) => <button key={x} type="button" aria-pressed={ziel === x} onClick={() => danach(() => setZiel(x))}>{eur(x)}{x === 15000 ? " und mehr" : ""}</button>)}
          </div>
          <Info t="Ist das überhaupt realistisch?">Im Vertrieb gibt es keine feste Gehaltstabelle. Was du verdienst, hängt von der Provision, deinem Einsatz und deiner Abschlussquote ab. Deshalb zeigen wir dir die Rechnung statt eines Versprechens.</Info>
        </>}

        {s === "detail" && det && <>
          {H(det.frage, det.hilfe)}
          <div className="optionen">{det.optionen.map((o) => <button key={o.v} type="button" className="option" aria-pressed={a.detail === o.v} onClick={() => nimm("detail", o.v)}><span className="option__emoji" aria-hidden="true"><IcCheck /></span><span>{o.v}</span></button>)}</div>
        </>}

        {s === "antwort" && r && ziel && <>
          {H(`So kommst du auf ${eur(ziel)} im Monat`, "Tippe eine Branche an und schau, wie sich die Rechnung ändert.")}
          <div className="fu__tabs" role="group" aria-label="Branche">
            {BRANCHEN.map((x) => <button key={x.id} type="button" aria-pressed={branche === x.id} onClick={() => setBranche(x.id)}>{x.label}</button>)}
          </div>
          <div className="fu__rechnung" key={branche} aria-live="polite">
            <small>Beispielrechnung · {r.b.label}</small>
            <div className="fu__formel"><div><b>{r.anzahl}</b><span>{r.anzahl === 1 ? r.b.einzahl : r.b.mehrzahl}</span></div><i>×</i><div><b>{eur(r.b.provision)}</b><span>Provision</span></div></div>
            <div className="fu__summe"><span>Dein Monat</span><b><Zaehler wert={r.summe} dauer={900} nach=" €" /></b></div>
            <ul><li><IcCheck />Das {r.anzahl === 1 ? "ist" : "sind"} {r.takt}</li><li><IcCheck />Dafür brauchst du etwa {r.gespraeche} {r.b.gespraech} im Monat</li></ul>
          </div>
          <p className="fu__satz">{r.sportlich ? <><b>Ehrlich gesagt: sehr sportlich.</b> Für {eur(ziel)} passt eine Branche mit größeren Provisionen besser, zum Beispiel Photovoltaik.</> : r.b.satz}</p>
          <button type="button" className="btn btn--gold quiz__weiter" onClick={() => nimmBranche(branche)}>{r.b.label} reizt mich <Pfeil /></button>
          <button type="button" className="fu__neben" onClick={() => nimmBranche(null)}>Ich bin offen für alles</button>
          <p className="fu__klein">Über 100 Vertriebe arbeiten mit unserem System. Alle Werte sind Beispiele vor Steuern und Abgaben und keine Verdienstzusage. Provision und Quote unterscheiden sich je nach Partner und Person.</p>
        </>}

        {s === "antwort" && det && gewaehlt && <>
          {H(gewaehlt.titel, gewaehlt.text)}
          <ul className="fu__punkte">{det.punkte.map((p) => <li key={p}><IcCheck />{p}</li>)}</ul>
          <h2>Welche Branche reizt dich am meisten?</h2>
          <div className="fu__tabs fu__tabs--gross">{BRANCHEN.map((x) => <button key={x.id} type="button" onClick={() => nimmBranche(x.id)}>{x.label}</button>)}<button type="button" onClick={() => nimmBranche(null)}>Bin offen</button></div>
        </>}

        {s === "rolle" && <>
          {H("Wie willst du am liebsten arbeiten?")}
          {wahl("rolle", ROLLEN)}
          <Info t="Vertrieb passt zu dir, wenn …"><ul><li>du dich selbst antreibst, ohne dass jemand hinter dir steht</li><li>du nach einem „Nein“ einfach weitermachst</li><li>du gern mit Menschen sprichst</li></ul></Info>
          <StimmeKlein id="marvin" />
        </>}
        {s === "erfahrung" && <>
          {H("Hast du schon Erfahrung im Vertrieb?")}
          {wahl("erfahrung", ERFAHRUNG)}
          <Info t="Klappt das auch ohne Erfahrung?"><b>Ja.</b> Viele unserer Partner suchen ausdrücklich Quereinsteiger. Mit Ehrgeiz und Zuverlässigkeit kommst du weiter als mit einem perfekten Lebenslauf.</Info>
          <StimmeKlein id="gueney" />
        </>}
        {s === "stunden" && zuWenig && <>
          {H("Das passt leider nicht zusammen.", `Unsere Partner suchen Leute, die mindestens ${MINDEST_STUNDEN} Stunden pro Woche arbeiten können. Mit ${a.stunden} Stunden können wir dich gerade nicht vermitteln.`)}
          <button type="button" className="btn btn--gold quiz__weiter" onClick={() => danach(() => { setZuWenig(false); setA((x) => ({ ...x, stunden: String(MINDEST_STUNDEN) })); })}>Doch, {MINDEST_STUNDEN} Stunden gehen <Pfeil /></button>
          <p className="fu__klein">Ändert sich deine Situation? Dann komm jederzeit wieder. Wir haben nichts von dir gespeichert.</p>
        </>}
        {s === "stunden" && !zuWenig && <>
          {H("Wie viele Stunden pro Woche kannst du arbeiten?")}
          <div className="optionen">
            {STUNDEN.map((o) => (
              <button key={o.v} type="button" className="option" aria-pressed={a.stunden === o.v} onClick={() => {
                if (Number(o.v) >= MINDEST_STUNDEN) return nimm("stunden", o.v);
                setA((x) => ({ ...x, stunden: o.v }));
                setZuWenig(true);
                melde("funnel_ausgefiltert", { grund: "stunden", stunden: Number(o.v) });
              }}>
                <span className="option__emoji" aria-hidden="true">{o.ic}</span><span>{o.label}</span>
              </button>
            ))}
          </div>
          <Info t={neu ? "Quereinsteiger? Genau dafür gibt es uns." : "Du bringst schon Erfahrung mit. Stark."}>{neu ? "Vor deinem ersten Tag bekommst du kostenlos unsere Masterclass. Danach läufst du mit erfahrenen Leuten mit, bis du sicher bist." : "Dann achten wir besonders auf Provisionsmodell, Aufstieg und Produkt, damit sich der Wechsel für dich wirklich lohnt."} Nebenbei am Feierabend vermitteln wir nicht.</Info>
          <StimmeKlein id="ivan" />
        </>}
        {s === "selbststaendig" && <>
          {H("Im Vertrieb startest du meist selbstständig auf Provision. Passt das für dich?")}
          {wahl("selbststaendig", SELBST)}
          <Info t="Was heißt das genau?">Du arbeitest als Handelsvertreter auf eigene Rechnung. Du bekommst Provision statt eines festen Gehalts und kümmerst dich selbst um Gewerbe, Steuern und Krankenversicherung. Eine kleine Rücklage für die ersten Wochen hilft. Wir gehen das am Telefon in Ruhe mit dir durch.</Info>
          <StimmeKlein id="juergen" />
        </>}
        {s === "mobilitaet" && <>
          {H("Hast du einen Führerschein?")}
          {wahl("mobilitaet", MOBIL)}
          <Info t="Warum fragen wir das?">{!offen && ["pv", "versicherung", "immobilien"].includes(branche) ? `Bei ${b.label} fährst du oft direkt zu deinen Kunden.` : "Im Außendienst musst du flexibel in dein Gebiet kommen."} Ohne Führerschein ist es nicht vorbei: Am Telefon oder in manchen Teams geht es auch so.</Info>
          <StimmeKlein id="malte" />
        </>}
        {s === "start" && <>
          {H("Wann kannst du loslegen?")}
          {wahl("start", START)}
          <Info t="So geht es nach dem Fragebogen weiter"><Ablauf /></Info>
          <StimmeKlein id="noah" />
        </>}
        {s === "alter" && <>
          {H("Wie alt bist du?")}
          <form onSubmit={(e) => { e.preventDefault(); danach(() => {}); }}>
            <div className="fu__alter">
              <output htmlFor="alter">{alter}{alter === 70 ? "+" : ""}<small> Jahre</small></output>
              <input id="alter" type="range" min={18} max={70} value={alter} aria-label="Dein Alter" onChange={(e) => setAlter(Number(e.target.value))} />
              <div aria-hidden="true"><span>18</span><span>70+</span></div>
            </div>
            <button type="submit" className="btn btn--gold quiz__weiter">Weiter <Pfeil /></button>
          </form>
          <Info t="Bin ich zu jung oder zu alt?">Nein. Ab 18 ist alles dabei. Im Vertrieb zählt, was du kannst und willst.</Info>
          <StimmeKlein id="tim" />
        </>}
        {s === "ort" && <>
          {H("Wo wohnst du?", "Damit du nicht quer durchs Land fahren musst.")}
          <form onSubmit={(e) => { e.preventDefault(); if (/^\d{5}$/.test(plz)) danach(() => {}); }}>
            <div className="feld"><label htmlFor="plz">Deine Postleitzahl</label><input id="plz" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="z. B. 10365" value={plz} onChange={(e) => setPlz(e.target.value.replace(/\D/g, "").slice(0, 5))} /></div>
            <div className="feld"><label id="um">Wie weit würdest du fahren?</label></div>
            <div className="fu__tabs" role="group" aria-labelledby="um">{UMKREIS.map(([v, l]) => <button key={v} type="button" aria-pressed={umkreis === v} onClick={() => setUmkreis(v)}>{l}</button>)}</div>
            <button type="submit" className="btn btn--gold quiz__weiter" disabled={!/^\d{5}$/.test(plz)}>Weiter <Pfeil /></button>
          </form>
        </>}
        {s === "foto" && <>
          {H("Zeig uns kurz, wer du bist.", "Ein normales Handyfoto reicht. So haben wir beim Telefonat ein Gesicht zu deinem Namen. Freiwillig.")}
          <label className="fu__foto">
            <input type="file" accept="image/*" onChange={async (e) => {
              const datei = e.target.files?.[0];
              e.target.value = "";
              if (!datei) return;
              try { setFoto(await fotoVerkleinern(datei)); setFotoFehler(false); } catch { setFotoFehler(true); }
            }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {foto ? <img src={foto} alt="Dein ausgewähltes Foto" /> : <i aria-hidden="true"><IcUser /></i>}
            <span>{foto ? "Anderes Foto wählen" : "Foto aufnehmen oder auswählen"}</span>
          </label>
          {fotoFehler && <div className="feld__fehler" role="alert">Dieses Bild konnten wir nicht öffnen. Bitte nimm ein anderes.</div>}
          {foto && <button type="button" className="btn btn--gold quiz__weiter" onClick={() => danach(() => {})}>Weiter zum letzten Schritt <Pfeil /></button>}
          <button type="button" className="fu__neben" onClick={() => danach(() => { setFoto(null); setFotoFehler(false); })}>Ohne Foto weiter</button>
          <Info t="Wer sieht mein Foto?">Nur unser Team. Vertriebsunternehmen bekommen es nicht, dort stellen wir dich zuerst anonym vor. Ob du ein Foto schickst, hat keinen Einfluss auf deine Bewerbung.</Info>
        </>}
        {s === "kontakt" && <>
          {H("Letzter Schritt: Wie erreichen wir dich?", "Wir rufen dich kurz an und sprechen über dein Ziel.")}
          <ul className="fu__profil" aria-label="Dein Profil">
            <li><small>{motiv === "geld" ? "Dein Ziel" : "Dir wichtig"}</small><b>{motiv === "geld" && ziel ? `${eur(ziel)} im Monat` : motivText}</b></li>
            <li><small>Branche</small><b>{offen ? "Offen für alles" : b.label}</b></li>
            <li><small>Start</small><b>{a.start}</b></li>
            <li><small>Region</small><b>{plz}{umkreis === "999" ? ", bundesweit" : `, ${umkreis} km`}</b></li>
          </ul>
          <form noValidate onSubmit={(e) => { e.preventDefault(); absenden(); }}>
            <div className="felder-2">
              <Feld id="vorname" label="Vorname" auto="given-name" wert={k.vorname} setze={(v) => setK({ ...k, vorname: v })} fehler={versucht ? fehler.vorname : undefined} />
              <Feld id="nachname" label="Nachname" auto="family-name" wert={k.nachname} setze={(v) => setK({ ...k, nachname: v })} fehler={versucht ? fehler.nachname : undefined} />
            </div>
            <Feld id="telefon" label="Handynummer" typ="tel" auto="tel" wert={k.telefon} setze={(v) => setK({ ...k, telefon: v })} fehler={versucht ? fehler.telefon : undefined} />
            <Feld id="email" label="E-Mail" typ="email" auto="email" wert={k.email} setze={(v) => setK({ ...k, email: v })} fehler={versucht ? fehler.email : undefined} />
            <div className="feld"><label id="zt">Wann passt dir ein Anruf am besten?</label></div>
            <div className="fu__tabs" role="group" aria-labelledby="zt">{ZEITEN.map((z) => <button key={z} type="button" aria-pressed={zeit === z} onClick={() => setZeit(z)}>{z}</button>)}</div>
            <div className="hp" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" value={k.website} onChange={(e) => setK({ ...k, website: e.target.value })} /></div>
            <label className="einwilligung">
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
              <span>Ich bin mindestens 18 Jahre alt und einverstanden, dass machvertrieb.de (Zoepp Consulting GmbH) meine Angaben speichert, mich telefonisch oder per E-Mail kontaktiert und mein Profil an passende Vertriebsunternehmen weitergibt, zunächst ohne Namen und Kontaktdaten. Widerruf jederzeit möglich. Details in der <Link href="/datenschutz" target="_blank">Datenschutzerklärung</Link>.</span>
            </label>
            {versucht && fehler.ok && <div className="feld__fehler">{fehler.ok}</div>}
            <button type="submit" className="btn btn--gold quiz__weiter" disabled={status === "sendet"}>{status === "sendet" ? "Wird gesendet …" : <>Kostenlos bewerben <Pfeil /></>}</button>
            {status === "fehler" && <div className="quiz__fehler" role="alert">Das hat leider nicht geklappt. Bitte versuch es gleich noch einmal.</div>}
            <div className="quiz__vertrauen"><span><IcLock />Anonym vorgestellt</span><span><IcShield />Geprüfte Partner</span><span><IcWallet />Kostenlos</span></div>
          </form>
        </>}
      </div>
    </div>
  );
}

function Info({ t, children }: { t: string; children: React.ReactNode }) {
  return <aside className="fu__info"><h2>{t}</h2><div>{children}</div></aside>;
}
function Ablauf() {
  return <ol className="fu__ablauf"><li><b>Kurzes Telefonat</b><span>Wir lernen dich kennen</span></li><li><b>Kostenlose Masterclass</b><span>Du gehst vorbereitet rein</span></li><li><b>Probetag</b><span>Du entscheidest, ob es passt</span></li></ol>;
}
function Feld(p: { id: string; label: string; typ?: string; auto: string; wert: string; setze: (v: string) => void; fehler?: string }) {
  return (
    <div className="feld">
      <label htmlFor={p.id}>{p.label}</label>
      <input id={p.id} type={p.typ ?? "text"} autoComplete={p.auto} value={p.wert} onChange={(e) => p.setze(e.target.value)} aria-invalid={!!p.fehler} aria-describedby={p.fehler ? `${p.id}-f` : undefined} />
      {p.fehler && <div id={`${p.id}-f`} className="feld__fehler">{p.fehler}</div>}
    </div>
  );
}
