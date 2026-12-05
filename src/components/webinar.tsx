"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { leseTracking } from "./tracking";
import { IcCalendar, IcCheck, IcX, Pfeil } from "./icons";
import { WEBINAR, icsText, terminDatum, terminText } from "@/lib/webinar";

const EVENT = "webinar-anmelden";

/** Gold-Knopf „Kostenlos Platz sichern“ mit Termin-Zeile darunter (Muster: CTA + Datum). */
export function AnmeldeKnopf({ text = "Kostenlos Platz sichern", zentriert = false, klein = false }: { text?: string; zentriert?: boolean; klein?: boolean }) {
  const t = terminText();
  if (klein)
    return (
      <button type="button" className="btn btn--brand btn--sm" onClick={() => window.dispatchEvent(new Event(EVENT))}>
        {text} <Pfeil />
      </button>
    );
  return (
    <div className={`wb-cta${zentriert ? " wb-cta--mitte" : ""}`}>
      <button type="button" className="btn btn--brand wb-cta__knopf" onClick={() => window.dispatchEvent(new Event(EVENT))}>
        {text} <Pfeil />
      </button>
      <span className="wb-cta__termin">
        <IcCalendar />
        <span>{t ? <>Live am <b>{t.tag}</b> um <b>{t.uhr}</b></> : <>Nächster Termin wird <b>in Kürze</b> bekanntgegeben</>}</span>
      </span>
    </div>
  );
}

/** Countdown bis zum Start (nur mit festem Termin). */
export function Countdown() {
  const [jetzt, setJetzt] = useState<number | null>(null);
  useEffect(() => {
    setJetzt(Date.now());
    const i = setInterval(() => setJetzt(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const d = terminDatum();
  if (!d || jetzt === null) return null;
  const rest = Math.max(0, d.getTime() - jetzt);
  if (rest === 0) return null;
  const teile = [
    [Math.floor(rest / 86_400_000), "Tage"],
    [Math.floor(rest / 3_600_000) % 24, "Std."],
    [Math.floor(rest / 60_000) % 60, "Min."],
    [Math.floor(rest / 1000) % 60, "Sek."],
  ] as const;
  return (
    <div className="wb-countdown" aria-label="Zeit bis zum Start">
      {teile.map(([w, l]) => (
        <div key={l}><b>{String(w).padStart(2, "0")}</b><small>{l}</small></div>
      ))}
    </div>
  );
}

type Daten = { vorname: string; email: string; telefon: string; plz: string };
const SCHRITTE: { id: keyof Daten; frage: (d: Daten) => string; hilfe?: string; platz: string; typ: string; mode: "text" | "email" | "tel" | "numeric"; auto: string }[] = [
  { id: "vorname", frage: () => "Wie heißt du?", platz: "Vorname", typ: "text", mode: "text", auto: "given-name" },
  { id: "email", frage: (d) => `Wohin dürfen wir deinen Platz eintragen, ${d.vorname}?`, hilfe: "Deine E-Mail-Adresse", platz: "name@beispiel.de", typ: "email", mode: "email", auto: "email" },
  { id: "telefon", frage: () => "Unter welcher Nummer erreichen wir dich?", hilfe: "Wir rufen dich vor dem Webinar kurz an, damit du den Zugang sicher hast.", platz: "Handynummer", typ: "tel", mode: "tel", auto: "tel" },
  { id: "plz", frage: () => "Wo wohnst du?", hilfe: "Damit wir dir später Vertriebe in deiner Nähe zeigen können.", platz: "PLZ, z. B. 10365", typ: "text", mode: "numeric", auto: "postal-code" },
];

function fehlerVon(id: keyof Daten, v: string): string | null {
  const s = v.trim();
  if (id === "vorname") return s.length >= 2 ? null : "Bitte gib deinen Vornamen an.";
  if (id === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? null : "Bitte gib eine gültige E-Mail-Adresse an.";
  if (id === "telefon") return s.replace(/\D/g, "").length >= 6 ? null : "Bitte gib eine Nummer an, unter der wir dich erreichen.";
  return /^\d{5}$/.test(s) ? null : "Bitte gib eine fünfstellige PLZ an.";
}

/** Anmelde-Dialog in 4 Schritten. Speichert als Bewerber (Kanal Karriere-Webinar), keine Mail. */
export function AnmeldeDialog() {
  const router = useRouter();
  const [offen, setOffen] = useState(false);
  const [i, setI] = useState(0);
  const [d, setD] = useState<Daten>({ vorname: "", email: "", telefon: "", plz: "" });
  const [fehler, setFehler] = useState<string | null>(null);
  const [einwilligung, setEinwilligung] = useState(false);
  const [sendet, setSendet] = useState(false);
  const [honig, setHonig] = useState("");
  const feld = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const auf = () => setOffen(true);
    window.addEventListener(EVENT, auf);
    return () => window.removeEventListener(EVENT, auf);
  }, []);
  useEffect(() => {
    if (!offen) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOffen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [offen]);
  useEffect(() => {
    if (offen) setTimeout(() => feld.current?.focus(), 60);
  }, [offen, i]);

  if (!offen) return null;
  const s = SCHRITTE[i];
  const letzter = i === SCHRITTE.length - 1;

  async function weiter(e: React.FormEvent) {
    e.preventDefault();
    const f = fehlerVon(s.id, d[s.id]);
    if (f) return setFehler(f);
    if (!letzter) {
      setFehler(null);
      return setI(i + 1);
    }
    if (!einwilligung) return setFehler("Bitte bestätige die Einwilligung.");
    setFehler(null);
    setSendet(true);
    try {
      const r = await fetch("/api/bewerbung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          webinar: true,
          vorname: d.vorname.trim(),
          email: d.email.trim(),
          telefon: d.telefon.trim(),
          plz: d.plz.trim(),
          einwilligung: true,
          website: honig,
          quiz: { webinar_termin: WEBINAR.start, webinar_titel: WEBINAR.titel },
          tracking: leseTracking(),
          seite: window.location.pathname + window.location.search,
        }),
      });
      if (!r.ok) {
        const j = await r.json().catch(() => ({}));
        throw new Error(j.error ?? "Speichern fehlgeschlagen.");
      }
      router.push(`/webinar/danke?n=${encodeURIComponent(d.vorname.trim().slice(0, 40))}`);
    } catch (err) {
      setFehler(err instanceof Error ? err.message : "Das hat nicht geklappt. Bitte versuch es noch einmal.");
      setSendet(false);
    }
  }

  return (
    <div className="wb-dialog" role="dialog" aria-modal="true" aria-label="Für das Webinar anmelden">
      <button type="button" className="wb-dialog__hinter" aria-label="Schließen" onClick={() => setOffen(false)} />
      <div className="wb-dialog__box">
        <div className="wb-dialog__kopf">
          <span>{i > 0 ? <button type="button" className="quiz__zurueck" onClick={() => { setFehler(null); setI(i - 1); }}>← Zurück</button> : "Kostenloser Platz"}</span>
          <span>Schritt {i + 1} von {SCHRITTE.length}</span>
          <button type="button" className="wb-dialog__zu" aria-label="Schließen" onClick={() => setOffen(false)}><IcX /></button>
        </div>
        <div className="quiz__fortschritt"><div style={{ width: `${((i + 1) / SCHRITTE.length) * 100}%` }} /></div>
        <form onSubmit={weiter} key={s.id} className="wb-dialog__form">
          <h2>{s.frage(d)}</h2>
          {s.hilfe && <p className="quiz__hilfe">{s.hilfe}</p>}
          <div className="feld">
            <input
              ref={feld}
              value={d[s.id]}
              onChange={(e) => setD({ ...d, [s.id]: s.id === "plz" ? e.target.value.replace(/\D/g, "").slice(0, 5) : e.target.value })}
              placeholder={s.platz}
              type={s.typ}
              inputMode={s.mode}
              autoComplete={s.auto}
              aria-invalid={!!fehler}
              aria-label={s.platz}
            />
          </div>
          {letzter && (
            <label className="einwilligung">
              <input type="checkbox" checked={einwilligung} onChange={(e) => setEinwilligung(e.target.checked)} />
              <span>
                Ich bin einverstanden, dass machvertrieb.de (Zoepp Consulting GmbH) meine Angaben speichert und mich telefonisch oder per E-Mail
                zum Webinar und zu passenden Jobs im Vertrieb kontaktiert. Widerruf jederzeit möglich. Details in der{" "}
                <Link href="/datenschutz" target="_blank">Datenschutzerklärung</Link>.
              </span>
            </label>
          )}
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={honig} onChange={(e) => setHonig(e.target.value)} name="website" />
          {fehler && <p className="feld__fehler">{fehler}</p>}
          <button type="submit" className="btn btn--brand wb-dialog__weiter" disabled={sendet}>
            {sendet ? "Wird gespeichert …" : letzter ? <>Platz verbindlich sichern <IcCheck /></> : <>Weiter <Pfeil /></>}
          </button>
          <p className="wb-dialog__klein">Kostenlos · dauert 30 Sekunden · kein Lebenslauf</p>
        </form>
      </div>
    </div>
  );
}

/** Lädt eine .ics-Datei mit dem Termin herunter (nichts wird verschickt). */
export function KalenderKnopf() {
  return (
    <button
      type="button"
      className="btn btn--ghost"
      onClick={() => {
        const d = terminDatum();
        if (!d) return;
        const url = URL.createObjectURL(new Blob([icsText(d)], { type: "text/calendar;charset=utf-8" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "karriere-webinar.ics";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}
    >
      <IcCalendar /> In meinen Kalender eintragen
    </button>
  );
}
