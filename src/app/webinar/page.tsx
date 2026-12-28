import type { Metadata } from "next";
import Image from "next/image";
import { AnmeldeDialog, AnmeldeKnopf, Countdown } from "@/components/webinar";
import { IcBolt, IcBriefcase, IcCalendar, IcCar, IcCheck, IcHandshake, IcHome, IcPhone, IcPlay, IcShield, IcTarget, IcTrend, IcUsers, IcWallet, IcX } from "@/components/icons";
import { WEBINAR, terminText } from "@/lib/webinar";
import felix from "../../../public/img/felix.jpg";

export const metadata: Metadata = {
  title: "Kostenloses Karriere-Webinar: 120.000 € im Jahr im Vertrieb",
  description: "Live mit Felix Zoepp: Wie du im Vertrieb 120.000 € im Jahr verdienen kannst – auch als Quereinsteiger. Kostenlos, 60 Minuten, mit Rechnung zum Mitschreiben.",
  alternates: { canonical: "/webinar" },
};

// Aufbau wie ein klassisches Webinar-Funnel (Hero mit Ticket, 3 Inhalts-Karten, Bonus, Speaker, Für wen/nicht, Abschluss),
// Inhalte über Felix, Stil: Liquid Glass in Gold (wie die übrige Seite, Felix 14.12.).

const KARTEN = [
  {
    nr: "01",
    t: <>Warum Vertrieb die <span className="serif">größte Chance</span> für Quereinsteiger ist</>,
    p: "Kein Gehaltsdeckel, keine Ausbildung nötig, kein Startkapital. Ich zeige dir, warum Leute ohne Abschluss im Vertrieb oft mehr verdienen als in ihrem alten Job – und warum trotzdem so viele scheitern.",
    visual: "branchen",
  },
  {
    nr: "02",
    t: <>Die Rechnung hinter <span className="serif">120.000 € im Jahr</span></>,
    p: "120.000 € sind 10.000 € im Monat. Ich rechne dir live vor, wie viele Gespräche, Abschlüsse und welche Provision du dafür brauchst – Schritt für Schritt, ohne Fantasiezahlen.",
    visual: "rechnung",
  },
  {
    nr: "03",
    t: <>Dein Weg in <span className="serif">4 Schritten</span> zum ersten großen Monat</>,
    p: "Vom ersten Telefonat bis zum Probetag: wie du den richtigen Vertrieb findest, dich vorbereitest und vom ersten Tag an Abschlüsse machst, statt monatelang zu probieren.",
    visual: "treppe",
  },
];

const BONUS = [
  "Die Beispielrechnung für 10.000 € im Monat zum Mitschreiben",
  "Welche Vertriebsart zu dir passt: viele kleine oder wenige große Provisionen",
  "Woran du seriöse Vertriebe erkennst – und wo du nie anfangen solltest",
  "Wie du deine ersten Gespräche führst, ohne aufdringlich zu sein",
  "Fragerunde live: Stell Felix deine Fragen direkt",
];

// Felix 14.12.: mehr darauf eingehen, welches Modell passt, wer der richtige Vertrieb ist und dass es schwarze Schafe gibt
const MODELLE = [
  {
    i: <IcBolt />, tag: "Viele kleine Provisionen", t: "Schnelle Abschlüsse, viele Gespräche",
    p: "Zum Beispiel Glasfaser oder Strom & Gas: kurze Gespräche, oft an der Haustür, viele Abschlüsse pro Woche. Du siehst schnell, ob es läuft.",
    passt: ["Du redest gern und viel", "Du willst schnell Ergebnisse sehen", "Ein Nein wirft dich nicht um"],
  },
  {
    i: <IcHome />, tag: "Wenige große Provisionen", t: "Weniger Abschlüsse, dafür größere",
    p: "Zum Beispiel Photovoltaik, Immobilien oder Finanzen: Termine mit Vorbereitung, längere Beratung, weniger Abschlüsse – jeder einzelne zählt mehr.",
    passt: ["Du berätst gern in Ruhe", "Du kannst dich in ein Produkt einarbeiten", "Du hältst längere Durststrecken aus"],
  },
  {
    i: <IcShield />, tag: "Angestellt", t: "Fixum + Provision",
    p: "Ein festes Grundgehalt gibt dir Sicherheit, die Provision kommt obendrauf. Dafür meist feste Zeiten und Abläufe.",
    passt: ["Du willst planbar starten", "Du brauchst ein festes Einkommen ab Monat eins", "Du magst klare Strukturen"],
  },
  {
    i: <IcBriefcase />, tag: "Selbstständig", t: "Handelsvertreter",
    p: "Du arbeitest auf eigene Rechnung, meist mit höherer Provision und freier Zeiteinteilung – aber ohne festes Gehalt.",
    passt: ["Du hast etwas Rücklage", "Du organisierst dich gern selbst", "Du willst nach oben keine Grenze"],
  },
];

const GUTER_VERTRIEB = [
  "Du zahlst nichts – keine Startgebühr, keine Schulungspakete, keine Lizenzen",
  "Es gibt eine echte Einarbeitung und jemanden, der deine ersten Termine begleitet",
  "Die Provision steht schriftlich im Vertrag, bevor du anfängst",
  "Dir wird offen erklärt, was bei Stornos passiert",
  "Du darfst vorher einen Probetag machen und echte Kollegen kennenlernen",
  "Du verdienst an verkauften Produkten, nicht am Anwerben neuer Leute",
];
const SCHWARZE_SCHAFE = [
  "Du sollst erst Geld zahlen – für Start, Schulung, Material oder ein „Paket“",
  "Das große Geld gibt es vor allem, wenn du neue Leute anwirbst",
  "Man verspricht dir Summen, kann sie aber nicht belegen",
  "Du sollst sofort unterschreiben, ohne Bedenkzeit",
  "Provision und Stornoregeln stehen nirgends schriftlich",
  "Nach der Unterschrift ist niemand mehr für dich da",
];

const SAEULEN = [
  { i: <IcPhone />, t: "Mit 0 angefangen", p: "Kein Abschluss, kein Plan, jeden Tag gezockt. Dann die Entscheidung: Ich lerne verkaufen." },
  { i: <IcTrend />, t: "10.000 € im 3. Monat", p: "Im dritten Monat im Vertrieb zum ersten Mal 10.000 € in einem Monat verdient." },
  { i: <IcCar />, t: "Porsche mit 23", p: "Heute über 100 Vertriebe, die mit meinem System arbeiten, und ein Team in Berlin." },
];

const PASST = [
  "Du willst mehr verdienen und bist bereit, dafür Gas zu geben",
  "Du kannst gut mit Menschen – Erfahrung im Vertrieb ist kein Muss",
  "Du willst in Vollzeit durchstarten, mindestens 40 Stunden pro Woche",
  "Du suchst einen seriösen Vertrieb, der dich richtig einarbeitet",
];
const PASST_NICHT = [
  "Du suchst schnelles Geld ohne Arbeit",
  "Du willst nur nebenbei ein paar Stunden reinschnuppern",
  "Du gibst nach dem ersten Nein auf",
  "Du willst dich nicht weiterentwickeln",
];

function KartenVisual({ art }: { art: string }) {
  if (art === "rechnung")
    return (
      <div className="wb-mock wb-mock--rechnung" aria-hidden>
        <div><span>Provision pro Abschluss</span><b>400 €</b></div>
        <div><span>Abschlüsse pro Woche</span><b>× 6</b></div>
        <div><span>Wochen im Monat</span><b>× 4,3</b></div>
        <div className="wb-mock__summe"><span>pro Monat</span><b>≈ 10.300 €</b></div>
      </div>
    );
  if (art === "treppe")
    return (
      <div className="wb-mock wb-mock--treppe" aria-hidden>
        {["Telefonat", "Vorbereitung", "Probetag", "Start"].map((t, k) => (
          <span key={t} style={{ ["--k" as string]: k }}><i>{k + 1}</i>{t}</span>
        ))}
      </div>
    );
  return (
    <div className="wb-mock wb-mock--branchen" aria-hidden>
      {["Glasfaser", "Photovoltaik", "Strom & Gas", "Versicherung"].map((t) => <span key={t}>{t}</span>)}
      <em><IcBolt /> kein Gehaltsdeckel</em>
    </div>
  );
}

export default function WebinarSeite() {
  const t = terminText();
  return (
    <div className="wb">
      <span className="wb-blob wb-blob--1" aria-hidden />
      <span className="wb-blob wb-blob--2" aria-hidden />
      <span className="wb-blob wb-blob--3" aria-hidden />

      <div className="wb-topbar">Das kostenlose Karriere-Webinar · für Quereinsteiger und Vertriebler, die mehr wollen</div>

      {/* ============ HERO ============ */}
      <section className="wb-hero wrap">
        <div className="wb-hero__text">
          <span className="wb-pille"><span className="wb-live" />Live-Webinar mit Felix Zoepp</span>
          <h1>Lerne, wie du im Vertrieb <span className="serif">120.000 € im Jahr</span> verdienen kannst.</h1>
          <p className="wb-lead">
            Auch ohne Erfahrung, ohne Studium und ohne Startkapital. <b>In meinem kostenlosen Live-Webinar rechne ich dir vor</b>, wie aus
            Gesprächen Abschlüsse und aus Abschlüssen 10.000 € im Monat werden – und wie du den Vertrieb findest, in dem das wirklich möglich ist.
          </p>
          <AnmeldeKnopf />
          <small className="wb-hinweis">Möglich, nicht garantiert: Was du verdienst, hängt von dir, deinem Einsatz und deinem Vertrieb ab.</small>
        </div>

        <div className="wb-hero__ticket">
          <div className="wb-ticket">
            <div className="wb-ticket__bild"><Image src={felix} alt="Felix Zoepp" priority placeholder="blur" sizes="260px" /></div>
            <div className="wb-ticket__inhalt">
              <span className="wb-ticket__label">Kostenloses Ticket</span>
              <b>Karriere-Webinar</b>
              <span className="wb-ticket__titel">120.000 € im Jahr im Vertrieb</span>
              <span className="wb-ticket__termin"><IcCalendar />{t ? `${t.tag} · ${t.uhr}` : "Termin folgt"}</span>
              <span className="wb-ticket__wer">mit Felix Zoepp</span>
            </div>
            <div className="wb-ticket__abriss" aria-hidden>
              <span>LIVE · {WEBINAR.dauerMin} MIN · ONLINE</span>
            </div>
          </div>
          <Countdown />
        </div>
      </section>

      {/* ============ DAS ERWARTET DICH ============ */}
      <section className="wb-section wrap">
        <div className="wb-kopf">
          <span className="wb-tag">Das erwartet dich</span>
          <h2>Das lernst du im <span className="serif">Karriere-Webinar</span></h2>
        </div>
        <div className="wb-karten">
          {KARTEN.map((k, n) => (
            <article key={k.nr} className="wb-karte" data-reveal style={{ ["--d" as string]: `${n * 90}ms` }}>
              <KartenVisual art={k.visual} />
              <span className="wb-karte__nr">{k.nr}</span>
              <h3>{k.t}</h3>
              <p>{k.p}</p>
            </article>
          ))}
        </div>
        <AnmeldeKnopf zentriert />
      </section>

      {/* ============ DIE RECHNUNG ============ */}
      <section className="wb-section wrap">
        <div className="wb-rechnung" data-reveal>
          <div>
            <span className="wb-tag wb-tag--hell">Mein Versprechen</span>
            <h2>Nach 60 Minuten weißt du genau, wie <span className="serif">120.000 €</span> im Jahr zustande kommen.</h2>
            <p>
              Keine Motivationsrede, sondern eine Rechnung. Ich zeige dir, wie viele Gespräche du pro Tag führst, wie viele davon zu Abschlüssen
              werden und welche Provision du brauchst – und welche Vertriebe so etwas überhaupt hergeben.
            </p>
          </div>
          <div className="wb-rechnung__zahlen">
            <div><small>pro Jahr</small><b>120.000 €</b></div>
            <div><small>pro Monat</small><b>10.000 €</b></div>
            <div><small>pro Arbeitstag</small><b>≈ 465 €</b></div>
            <p>Beispielrechnung. Höhe der Provision und Abschlussquote hängen vom Vertrieb, der Branche und deinem Einsatz ab.</p>
          </div>
        </div>
      </section>

      {/* ============ WELCHES MODELL ============ */}
      <section className="wb-section wrap">
        <div className="wb-kopf">
          <span className="wb-tag">Welches Modell passt zu dir?</span>
          <h2>Vertrieb ist nicht gleich <span className="serif">Vertrieb.</span></h2>
          <p className="wb-lead wb-kopf__lead">
            Die meisten scheitern nicht am Verkaufen, sondern am falschen Modell. Wer lieber in Ruhe berät, geht an der Haustür kaputt – und
            umgekehrt. Im Webinar gehen wir durch, welches Modell zu dir passt.
          </p>
        </div>
        <div className="wb-modelle">
          {MODELLE.map((m, n) => (
            <article key={m.tag} className="wb-modell" data-reveal style={{ ["--d" as string]: `${n * 80}ms` }}>
              <div className="wb-modell__kopf"><i>{m.i}</i><span>{m.tag}</span></div>
              <h3>{m.t}</h3>
              <p>{m.p}</p>
              <small>Passt zu dir, wenn …</small>
              <ul>{m.passt.map((x) => <li key={x}><IcCheck />{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      {/* ============ DER RICHTIGE VERTRIEB / SCHWARZE SCHAFE ============ */}
      <section className="wb-section wrap">
        <div className="wb-kopf">
          <span className="wb-tag">Der richtige Vertrieb</span>
          <h2>Es gibt großartige Vertriebe – und <span className="serif">schwarze Schafe.</span></h2>
          <p className="wb-lead wb-kopf__lead">
            Das Modell kann noch so gut passen: Beim falschen Unternehmen verlierst du Zeit, Nerven und im schlimmsten Fall Geld. Daran
            erkennst du den Unterschied – schon vor dem ersten Arbeitstag.
          </p>
        </div>
        <div className="wb-passt">
          <div className="wb-passt__spalte wb-passt__spalte--ja" data-reveal="links">
            <h3><span><IcHandshake /></span>Daran erkennst du einen guten Vertrieb</h3>
            <ul>{GUTER_VERTRIEB.map((p) => <li key={p}><IcCheck />{p}</li>)}</ul>
          </div>
          <div className="wb-passt__spalte wb-passt__spalte--warnung" data-reveal="rechts">
            <h3><span><IcX /></span>Finger weg, wenn …</h3>
            <ul>{SCHWARZE_SCHAFE.map((p) => <li key={p}><IcX />{p}</li>)}</ul>
          </div>
        </div>
        <p className="wb-fazit" data-reveal>
          <b>Genau das klären wir vorher mit dir.</b> Im Kennenlerngespräch schauen wir gemeinsam, welches Modell zu dir passt und welche
          Vertriebe dafür in Frage kommen – damit dein erster Tag nicht dein letzter wird.
        </p>
        <AnmeldeKnopf zentriert />
      </section>

      {/* ============ BONUS ============ */}
      <section className="wb-section wrap">
        <div className="wb-kopf">
          <span className="wb-tag">Obendrauf</span>
          <h2>Was du zusätzlich aus dem <span className="serif">Webinar</span> mitnimmst</h2>
        </div>
        <ul className="wb-bonus" data-reveal>
          {BONUS.map((b) => <li key={b}><span><IcCheck /></span>{b}</li>)}
        </ul>
        <AnmeldeKnopf zentriert />
      </section>

      {/* ============ FELIX ============ */}
      <section className="wb-section wrap">
        <div className="wb-felix">
          <div className="wb-felix__bild" data-reveal="links">
            <Image src={felix} alt="Felix Zoepp" placeholder="blur" sizes="(max-width: 900px) 100vw, 40vw" />
            <span className="wb-felix__badge"><IcPlay />Dein Speaker</span>
          </div>
          <div data-reveal="rechts">
            <span className="wb-tag">Wer ist Felix Zoepp?</span>
            <h2>Vom Zocker im Kinderzimmer zum <span className="serif">Porsche mit 23.</span></h2>
            <p className="wb-lead">
              Ich hatte keinen reichen Papa und keine guten Noten. Ich hatte nur die Entscheidung, verkaufen zu lernen. Heute arbeiten über 100
              Vertriebe mit meinem System – und genau diesen Weg zeige ich dir im Webinar.
            </p>
            <div className="wb-saeulen">
              {SAEULEN.map((s) => (
                <div key={s.t} className="wb-saeule"><i>{s.i}</i><b>{s.t}</b><span>{s.p}</span></div>
              ))}
            </div>
            <p className="wb-unterschrift">„Wenn ich das aus dem Kinderzimmer geschafft habe, kannst du es auch.“ <span>– Felix</span></p>
          </div>
        </div>
      </section>

      {/* ============ FÜR WEN ============ */}
      <section className="wb-section wrap">
        <div className="wb-kopf">
          <span className="wb-tag">Ehrlich gesagt</span>
          <h2>Für wen das Webinar <span className="serif">passt</span> – und für wen nicht</h2>
        </div>
        <div className="wb-passt">
          <div className="wb-passt__spalte wb-passt__spalte--ja" data-reveal="links">
            <h3><span><IcTarget /></span>Das Webinar ist für dich, wenn …</h3>
            <ul>{PASST.map((p) => <li key={p}><IcCheck />{p}</li>)}</ul>
          </div>
          <div className="wb-passt__spalte" data-reveal="rechts">
            <h3><span><IcX /></span>Nicht für dich, wenn …</h3>
            <ul>{PASST_NICHT.map((p) => <li key={p}><IcX />{p}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* ============ ABSCHLUSS ============ */}
      <section className="wb-section wrap">
        <div className="wb-finale" data-reveal="zoom">
          <span className="wb-tag wb-tag--hell"><IcUsers />Live, online, kostenlos</span>
          <h2>Dein Platz für <span className="serif">120.000 € im Jahr</span> ist kostenlos.</h2>
          <p>60 Minuten, live und online. Sichere dir jetzt deinen Platz – wir rufen dich vorher kurz an, damit du sicher dabei bist.</p>
          <AnmeldeKnopf zentriert text="Jetzt kostenlos teilnehmen" />
          <small><IcWallet /> 100 % kostenlos · kein Lebenslauf · keine Verpflichtung</small>
        </div>
      </section>

      <div className="mobil-cta wb-mobil">
        <span>{t ? `Live · ${t.tag} ${t.uhr}` : "Kostenloses Webinar"}</span>
        <AnmeldeKnopfKlein />
      </div>
      <AnmeldeDialog />
    </div>
  );
}

function AnmeldeKnopfKlein() {
  return <AnmeldeKnopf text="Platz sichern" klein />;
}
