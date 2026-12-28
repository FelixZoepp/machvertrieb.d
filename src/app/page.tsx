import type React from "react";
import Link from "next/link";
import Image from "next/image";
import { STIMMEN } from "@/lib/stimmen";
import { Faq, JsonLd, faqSchema } from "@/components/faq";
import { ArtenWahl } from "@/components/arten-wahl";
import { SzAnruf, SzAnzeigen, SzAngebote, SzFrage, SzGehalt, SzKurve, SzSchicht, SzTeam, SzVertroestet, SzVideo, SzZiele } from "@/components/szenen";
import { FelixFilm, VorherNachher } from "@/components/felix-story";
import { Bento } from "@/components/bento";
import { VermittlungScreen } from "@/components/vermittlung-screen";
import { Karte } from "@/components/karte";
import { LogoLeiste } from "@/components/logo-leiste";
import { Zaehler } from "@/components/zaehler";
import { IcCheck, IcPlay, IcX, Pfeil } from "@/components/icons";
import felix from "../../public/img/felix.jpg";

const PROBLEME: { S: () => React.ReactNode; t: string; p: string }[] = [
  { S: SzGehalt, t: "Dein Gehalt hat einen Deckel", p: "Egal, wie viel du gibst: Am Monatsende steht immer dieselbe Zahl auf dem Konto." },
  { S: SzSchicht, t: "Der Schichtplan bestimmt dein Leben", p: "Wochenenden, Spätdienst, Feiertage. Freizeit gibt es, wenn der Plan es erlaubt." },
  { S: SzAnzeigen, t: "Du weißt nicht, wo du anfangen sollst", p: "Tausende Anzeigen, alle klingen gleich. Ohne Erfahrung fühlt sich jede Bewerbung wie Lotto an." },
  { S: SzVertroestet, t: "Angst, beim Falschen zu landen", p: "Schlechtes Produkt, Provision kommt nie, keiner bringt dir was bei. Davon hast du schon gehört." },
];

const TRAUM = [
  { S: SzKurve, t: <>Der erste Monat, in dem du <span className="serif">mehr verdienst</span> als je zuvor.</>, p: "Im Vertrieb verdienst du an jedem Kunden mit. Wer dranbleibt und gut ausgebildet wird, sieht das irgendwann auf dem Konto." },
  { S: SzZiele, t: <>Ziele, die plötzlich <span className="serif">realistisch</span> werden.</>, p: "Das eigene Auto. Die eigene Wohnung. Urlaub, ohne vorher dreimal zu rechnen. Für viele ist genau das der Grund, warum sie anfangen." },
  { S: SzTeam, t: <>Ein Team, das dich <span className="serif">mitzieht.</span></>, p: "Leute, die gewinnen wollen und dich pushen. Statt Kollegen, die dir sagen, dass sowieso nichts geht." },
];

const WEGE: { S: () => React.ReactNode; z: string; t: string; p: string }[] = [
  { S: SzFrage, z: "2 Minuten online", t: "Fragen beantworten", p: "Wie willst du arbeiten, was willst du verdienen, wo wohnst du? Kein Lebenslauf, kein Anschreiben." },
  { S: SzAnruf, z: "Kennenlernen", t: "Wir rufen dich an", p: "Wir lernen dich kennen und schauen gemeinsam, welche Vertriebe wirklich zu dir passen." },
  { S: SzVideo, z: "Online, ca. 1 Stunde", t: "Kostenlose Vorbereitung", p: "In unserer Masterclass lernst du das richtige Mindset und wie du im Gespräch überzeugst." },
  { S: SzAngebote, z: "Du entscheidest", t: "Probetag und Start", p: "Passende Vertriebe melden sich bei dir. Du suchst dir aus, wo du zum Probetag gehst, und startest." },
];

const KRITERIEN = [
  { t: "Ein Produkt, hinter dem du stehen kannst", p: "Keine Abo-Fallen, keine Drückerkolonnen, kein Produkt, für das du dich schämen musst." },
  { t: "Provisionen, die wirklich kommen", p: "Klares Modell, pünktliche Abrechnung. Vor dem Start weißt du, wofür du wie viel bekommst." },
  { t: "Echte Einarbeitung", p: "Mitlaufen, Schulungen, feste Ansprechpartner. Kein Sprung ins kalte Wasser." },
  { t: "Leute, die bleiben", p: "Wir schauen, wie lange Leute bei einem Partner bleiben. Hohe Fluktuation fliegt raus." },
];

const FAQ = [
  { q: "Brauche ich Erfahrung im Vertrieb?", a: "Nein. Viele unserer Partner suchen ausdrücklich Quereinsteiger, zum Beispiel aus Gastro, Handwerk, Einzelhandel oder Pflege. Wichtiger sind Ehrgeiz und Zuverlässigkeit. Den Rest lernst du in der Vorbereitung und der Einarbeitung." },
  { q: "Woher weiß ich, dass der Vertrieb seriös ist?", a: "Jeder Partner muss durch unseren Check: Produkt, Provisionsmodell, Auszahlung, Einarbeitung und wie lange Leute dort bleiben. Felix und sein Team arbeiten täglich mit Vertrieben und wissen, wer seine Leute fair behandelt." },
  { q: "Werden die Provisionen wirklich ausgezahlt?", a: "Unsere Partner verpflichten sich zu klarer, pünktlicher Abrechnung. Du weißt vor dem Start, wofür du wie viel bekommst. Hält sich ein Partner nicht daran, arbeiten wir nicht mehr mit ihm." },
  { q: "Was verdient man im Vertrieb?", a: "Das hängt von der Art des Vertriebs, deinem Einsatz und deinem Partner ab. Manche zahlen viele kleinere Provisionen, andere wenige große, manche ein Fixum plus Provision. Im Telefonat sagen wir dir ehrlich, was in deinem Fall realistisch ist." },
  { q: "Geht das auch nebenberuflich?", a: "Nein. Unsere Partner suchen Leute, die es ernst meinen: Vollzeit oder Teilzeit." },
  { q: "Warum soll ich mich nicht einfach selbst bewerben?", a: "Weil du dann oft nicht weißt, woran du bist. Viele verspielen ihre Chance im falschen Vertrieb. Über uns bekommst du geprüfte Partner, eine Vorbereitung und mehrere Angebote zur Auswahl." },
  { q: "Bekommt mein Chef oder jemand anderes meine Daten?", a: "Nein. Dein Profil geht zuerst ohne Namen und Kontaktdaten an passende Partner. Erst wenn einer dich kennenlernen möchte und du einverstanden bist, bringen wir euch zusammen." },
  { q: "Kostet mich das etwas?", a: "Nein. Fragebogen, Telefonat, Vorbereitung und Vermittlung sind für dich komplett kostenlos." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />

      {/* ================= HERO ================= */}
      <section className="hero2">
        <div className="hero2__block">
          <div className="hero2__bild"><Image src={felix} alt="Felix Zoepp, Gründer von machvertrieb.de" priority placeholder="blur" sizes="60vw" /></div>
          <div className="hero2__inhalt">
            <span className="hero2__pille">Für Quereinsteiger &amp; Vertriebler in ganz Deutschland</span>
            <h1>Starte im Vertrieb und verdiene <span className="serif">10.000 € im Monat und mehr.</span></h1>
            <p className="hero2__text">Wir haben die Partner und das Netzwerk: über 100 Vertriebe arbeiten mit Felix&apos; System. Wir suchen den passenden für dich raus und bringen dich vorbereitet zum Probetag.</p>
            <ul className="hero2__checks">
              <li><IcCheck />Geprüfte Partner aus unserem Netzwerk, kein Scam</li>
              <li><IcCheck />Kostenlose Vorbereitung, bevor du startest</li>
              <li><IcCheck />Mehrere Angebote, du entscheidest</li>
              <li><IcCheck />Vollzeit oder Teilzeit, in deiner Region</li>
            </ul>
            <div><Link href="/bewerben" className="btn btn--brand">Jetzt Vertrieb finden, der zu mir passt <Pfeil /></Link></div>
            <small className="hero2__hinweis">Möglich, nicht garantiert: Was du verdienst, hängt von dir und deinem Einsatz ab.</small>
          </div>
          <Link href="#felix" className="hero2__felix"><i><IcPlay /></i><div><b>Felix Zoepp</b><span>Vom Zocker zum Porsche mit 23</span></div></Link>
        </div>
      </section>

      {/* ================= KUNDENLOGOS ================= */}
      <LogoLeiste />

      {/* ================= PROBLEM ================= */}
      <section className="section">
        <div className="wrap">
          <div className="head center" data-reveal>
            <span className="tag">Kennst du das?</span>
            <h2 className="h2">Du gibst alles. <span className="b">Und es reicht trotzdem nicht.</span></h2>
            <p className="lead">Du kannst gut mit Menschen, bist fleißig und willst mehr. Aber in deinem Job geht es nicht voran.</p>
          </div>
          <div className="pb">
            {PROBLEME.map((x, k) => (
              <div key={x.t} className="pb__k" data-reveal={k % 2 ? "rechts" : "links"}>
                <x.S />
                <div><h3>{x.t}</h3><p>{x.p}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRAUM ================= */}
      <section className="section section--soft" style={{ overflow: "hidden" }}>
        <div className="motiv motiv--loewe" aria-hidden="true" />
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="tag">Stell dir vor</span>
            <h2 className="h2">Was wäre, wenn sich deine Arbeit <span className="b">endlich lohnt?</span></h2>
            <p className="lead">Im Vertrieb gibt es keine Gehaltstabelle, die dich bremst. Was du verdienst, hängt an dir. Genau deshalb haben so viele, die heute ganz vorne sind, mal ganz ohne Erfahrung angefangen.</p>
          </div>
          <div className="tb">
            {TRAUM.map((x, k) => (
              <div key={k} className="tb__k" data-reveal="zoom" style={{ ["--d" as string]: `${k * 110}ms` }}>
                <x.S />
                <div><h3>{x.t}</h3><p>{x.p}</p></div>
              </div>
            ))}
          </div>
          <p className="hinweis-klein">Was du verdienst, hängt von dir, deinem Einsatz und deinem Vertrieb ab. Wir versprechen dir kein Einkommen, aber den richtigen Start.</p>
          <div className="cta-zeile"><Link href="/bewerben" className="btn btn--brand">Jetzt Vertrieb finden, der zu mir passt <Pfeil /></Link></div>
        </div>
      </section>

      {/* ================= BENTO ================= */}
      <section className="section" style={{ overflow: "hidden" }}>
        <div className="wrap">
          <div className="head center" data-reveal>
            <span className="tag">So fühlt sich Vertrieb an</span>
            <h2 className="h2">Jeder Abschluss. <span className="b">Schwarz auf weiß.</span></h2>
            <p className="lead">Du siehst genau, wofür du dein Geld bekommst. Und wie viel, entscheidest du.</p>
          </div>
          <Bento />
          <p className="hinweis-klein" style={{ textAlign: "center" }}>Beispielhafte Darstellung. Höhe und Takt der Provisionen hängen vom Vertrieb, der Branche und deinem Einsatz ab.</p>
        </div>
      </section>

      {/* ================= VERTRIEBSARTEN ================= */}
      <section id="arten" className="section">
        <div className="wrap">
          <div className="head center" data-reveal>
            <span className="tag">Welcher Vertrieb passt zu dir?</span>
            <h2 className="h2">Viele Provisionen oder <span className="b">wenige große?</span></h2>
            <p className="lead">Vertrieb ist nicht gleich Vertrieb. Manche wollen jede Woche Geld sehen, andere lieber weniger Kunden und dafür richtig große Provisionen. Wir finden raus, was zu dir passt.</p>
          </div>
          <ArtenWahl />
          <div className="cta-zeile"><Link href="/bewerben" className="btn btn--brand">Finde raus, welcher Vertrieb zu dir passt <Pfeil /></Link></div>
        </div>
      </section>

      {/* ================= ABLAUF ================= */}
      <section id="ablauf" className="section section--soft" style={{ overflow: "hidden" }}>
        <div className="motiv motiv--wellen" aria-hidden="true" />
        <div className="wrap">
          <div className="head center" data-reveal>
            <span className="tag">So läuft&apos;s</span>
            <h2 className="h2">Einmal bewerben. <span className="b">Vorbereitet starten.</span></h2>
            <p className="lead">Kein Bewerbungsmarathon, keine Vorstellungsgespräche, bei denen du dich verkaufen musst. Wir machen das mit dir zusammen.</p>
          </div>
          <ol className="ab" data-progress>
            {WEGE.map((w, k) => (
              <li key={w.t} className="ab__k" data-reveal style={{ ["--d" as string]: `${k * 120}ms` }}>
                <w.S />
                <span className="ab__nr">{k + 1}</span>
                <span className="ab__zeit">{w.z}</span>
                <h3>{w.t}</h3>
                <p>{w.p}</p>
              </li>
            ))}
          </ol>
          <div className="cta-zeile"><Link href="/bewerben" className="btn btn--brand">Jetzt in 2 Minuten starten <Pfeil /></Link></div>
        </div>
      </section>

      {/* ================= SICHERHEIT / RADAR ================= */}
      <section id="sicherheit" className="section" style={{ overflow: "hidden" }}>
        <div className="motiv motiv--loewe" aria-hidden="true" style={{ opacity: 0.6 }} />
        <div className="wrap radar-block">
          <VermittlungScreen />
          <div className="head" data-reveal>
            <span className="tag">Deine Sicherheit</span>
            <h2 className="h2">Wir lassen dich nicht <span className="b">beim Falschen landen.</span></h2>
            <p className="lead">Im Vertrieb gibt es großartige Unternehmen und welche, die Leute benutzen. Bevor wir dich irgendwohin vermitteln, muss jeder Partner durch unseren Check.</p>
            <ul className="kriterien">
              {KRITERIEN.map((k) => (<li key={k.t}><span className="haken"><IcCheck /></span><div><b>{k.t}</b><span>{k.p}</span></div></li>))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= KARTE ================= */}
      <section id="partner" className="section">
        <div className="wrap">
          <div className="karte-block" data-reveal="kippen">
            <div style={{ position: "relative" }}>
              <span className="tag">Deutschlandweit</span>
              <h2 className="h2" style={{ marginTop: 14 }}>Aus Berlin. <span className="b">Partner in ganz Deutschland.</span></h2>
              <p className="lead">Unser Sitz ist in der Bornitzstraße in Berlin. Von hier aus arbeiten wir mit Vertrieben in ganz Deutschland zusammen: Glasfaser, Strom und Gas, Photovoltaik, Versicherung und mehr.</p>
              <div className="karte-zahlen">
                <div><b><Zaehler wert={103} /></b><small>Vertriebe mit Felix&apos; System</small></div>
                <div><b><Zaehler wert={16} /></b><small>Bundesländer erreichbar</small></div>
                <div><b>1</b><small>Ansprechpartner für dich</small></div>
              </div>
              <ul className="karte-legende">
                <li><i className="sitz" />Unser Sitz</li>
                <li><i />Partner-Standort</li>
                <li><i className="region" />Partner-Region</li>
                <li><i className="stadt" />Vermittlung möglich</li>
              </ul>
            </div>
            <Karte />
          </div>
        </div>
      </section>

      {/* ================= VERGLEICH ================= */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="head center" data-reveal>
            <span className="tag">Selbst bewerben oder mit uns?</span>
            <h2 className="h2">Allein ist es <span className="b">ein Glücksspiel.</span></h2>
          </div>
          <div className="vergleich vergleich--2">
            <div className="vergleich__col" data-reveal="links">
              <h3>Allein bewerben</h3>
              <ul>{["Du weißt nicht, ob der Vertrieb seriös ist", "Unklar, ob die Provision wirklich kommt", "Einarbeitung ist Glückssache", "Lebenslauf, Anschreiben, Vorstellungsgespräch", "Passt es nicht, ist die Chance weg"].map((t) => <li key={t}><IcX />{t}</li>)}</ul>
            </div>
            <div className="vergleich__col vergleich__col--top" data-reveal="rechts">
              <h3>Über machvertrieb.de</h3>
              <ul>{["Nur geprüfte, seriöse Partner", "Klare Provisionen, die gezahlt werden", "Kostenlose Vorbereitung vor dem Start", "Kein Lebenslauf, nur Probetag", "Mehrere Angebote, du entscheidest", "Für dich kostenlos"].map((t) => <li key={t}><IcCheck />{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FELIX ================= */}
      <section id="felix" className="fs">
        <div className="fs__kopf">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fs__bild" src="/img/laufbahn/schreibtisch.webp" alt="Felix Zoepp am Schreibtisch in seinem Büro" loading="lazy" />
          <div className="wrap fs__inhalt" data-reveal>
            <span className="tag tag--dunkel">Wer dahintersteckt</span>
            <h2>Vom Zocker im Kinderzimmer <span className="serif">zum Porsche mit 23.</span></h2>
            <p>Kein reicher Papa, keine guten Noten, kein Plan. Nur die Entscheidung, verkaufen zu lernen. Genau diese Chance will Felix mit machvertrieb.de an dich weitergeben.</p>
            <dl className="fs__zahlen">
              <div><dt>3. Monat</dt><dd>erstmals 10.000 € in einem Monat</dd></div>
              <div><dt><Zaehler wert={103} /></dt><dd>Vertriebe arbeiten mit seinem System</dd></div>
              <div><dt>300.000 €+</dt><dd>in Coachings investiert</dd></div>
            </dl>
          </div>
        </div>
        <FelixFilm />
        <div className="wrap fs__ende">
          <VorherNachher />
          <div data-reveal>
            <h2 className="h2">Vom 500-€-Passat <span className="b">zum Porsche.</span></h2>
            <p>Keine Erbschaft, kein Startkapital. Nur Telefon, Disziplin und jeden Tag dranbleiben.</p>
            <Link href="/bewerben" className="btn btn--brand">Jetzt Vertrieb finden, der zu mir passt <Pfeil /></Link>
            <small>Das ist Felix&apos; Weg, kein Einkommensversprechen.</small>
          </div>
        </div>
      </section>

      {/* ================= ERFAHRUNGEN (erst mit echten Videos sichtbar) ================= */}
      {STIMMEN.length > 0 && (
        <section id="erfahrungen" className="section section--soft">
          <div className="wrap">
            <div className="head center"><span className="tag">Erfahrungen</span><h2 className="h2">Über uns gestartet. <span className="b">Heute erfolgreich.</span></h2></div>
            <div className="grid grid--3">
              {STIMMEN.map((s) => (
                <figure key={s.name} className="card" style={{ margin: 0 }}>
                  <video src={s.video} poster={s.poster} controls preload="none" playsInline style={{ borderRadius: 16, aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }} />
                  <figcaption><h3>{s.name}</h3><p>Vorher: {s.vorher} · Heute: {s.heute}</p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}
      <section id="faq" className="section section--soft">
        <div className="wrap">
          <div className="head center"><span className="tag">Fragen</span><h2 className="h2">Ehrliche <span className="b">Antworten.</span></h2></div>
          <Faq items={FAQ} />
        </div>
      </section>

      {/* ================= ABSCHLUSS ================= */}
      <section style={{ padding: "clamp(64px, 8vw, 110px) 0" }}>
        <div className="finale2">
          <Image src={felix} alt="" sizes="55vw" />
          <div className="finale2__inhalt">
            <h2>Dein Neustart beginnt <span className="serif">mit 2 Minuten.</span></h2>
            <p>Beantworte ein paar Fragen. Wir finden den Vertrieb, der zu dir passt. Du musst nur noch zum Probetag.</p>
            <div><Link href="/bewerben" className="btn btn--brand">Jetzt Vertrieb finden, der zu mir passt <Pfeil /></Link></div>
          </div>
        </div>
      </section>

      <div className="mobil-cta"><span>Passenden Vertrieb finden</span><Link href="/bewerben" className="btn btn--brand">Starten <Pfeil /></Link></div>
    </>
  );
}
