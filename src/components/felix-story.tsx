"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

// Felix' Weg als Film: Am Desktop fährt die Bildspur beim Scrollen quer durch, am Handy wird gewischt.
// Die Bilder starten schwarz-weiß und werden bis „Heute“ farbig.
const STATIONEN: { j: string; t: string; p: string; src: string; alt: string; pos: string; grau: number; video?: string; text?: string }[] = [
  { j: "2018", t: "„Aus mir wird nichts.“", p: "Schlechte Noten, jeden Tag gezockt, kein Plan. Ich habe mir selbst gesagt, dass aus mir nichts wird.", src: "2018.jpg", alt: "Felix als Jugendlicher", pos: "50% 8%", grau: 1 },
  { j: "2021", t: "Studium. Gezwungenermaßen.", p: "Nebenbei mit Freunden versucht, Geld zu verdienen: Social-Media-Beiträge, Videokurse für 50 €. Eineinhalb Jahre rumgedümpelt, ohne dass wirklich was hängen blieb.", src: "2021.jpg", alt: "Felix' bester Freund am Schreibtisch im ersten gemeinsamen Setup", pos: "60% 20%", grau: 0.85, text: "Mein bester Freund bei unserem ersten Setup" },
  { j: "Der Wendepunkt", t: "Nur noch eins: verkaufen lernen.", p: "Im dritten Monat zum ersten Mal 10.000 € in einem Monat. Danach den ersten Vertrieb aus dem Kinderzimmer aufgebaut.", src: "wendepunkt.jpg", alt: "Felix in seinem Zimmer", pos: "50% 45%", grau: 0.55 },
  { j: "2022 bis 2024", t: "14 Stunden am Tag. Fast pleite.", p: "Erstes Büro, ein kleiner Raum. Sechs Vollzeitkräfte und trotzdem fast pleite.", src: "hustle-poster.jpg", video: "hustle.mp4", alt: "Felix telefoniert im ersten Büro", pos: "50% 60%", grau: 0.3, text: "Alltag im ersten Büro" },
  { j: "Ende 2024", t: "Nicht aufgegeben.", p: "Neues Büro mit 130 Quadratmetern. 2025 ein gutes Jahr, 2026 ein noch besseres.", src: "buero.jpg", alt: "Lobby unseres Bürogebäudes in Berlin mit dem Zoepp-Regiestuhl", pos: "50% 70%", grau: 0 },
  { j: "Heute", t: "Porsche mit 23.", p: "Über 100 Kunden, sechsstellige Monatsumsätze, über 300.000 € in Coachings investiert. Diese Chance gebe ich mit machvertrieb.de weiter.", src: "porsche.jpg", alt: "Felix am Steuer seines Porsche", pos: "50% 60%", grau: 0 },
];

// Lädt und spielt das Video erst, wenn es ins Bild kommt (spart am Handy Datenvolumen)
function FilmVideo({ src, poster, alt, pos }: { src: string; poster: string; alt: string; pos: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={alt} style={{ objectPosition: pos }} />;
}

export function FelixFilm() {
  const huelle = useRef<HTMLDivElement>(null);
  const spur = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const h = huelle.current, s = spur.current;
    if (!h || !s) return;
    const mq = matchMedia("(min-width: 861px) and (prefers-reduced-motion: no-preference)");
    let raf = 0, weg = 0;
    const lauf = () => {
      raf = 0;
      if (!mq.matches) return;
      const p = Math.min(1, Math.max(0, -h.getBoundingClientRect().top / Math.max(1, weg)));
      s.style.transform = `translate3d(${(-p * weg).toFixed(1)}px,0,0)`;
      h.style.setProperty("--p", p.toFixed(4));
    };
    const mass = () => {
      if (mq.matches) { weg = Math.max(0, s.scrollWidth - innerWidth); h.style.height = `${weg + innerHeight}px`; lauf(); }
      else { h.style.height = ""; s.style.transform = ""; }
    };
    const scroll = () => { if (!raf) raf = requestAnimationFrame(lauf); };
    mass();
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", mass);
    return () => { removeEventListener("scroll", scroll); removeEventListener("resize", mass); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={huelle} className="film">
      <div className="film__fenster">
        <ol ref={spur} className="film__spur" tabIndex={0} aria-label="Felix' Weg von 2018 bis heute">
          {STATIONEN.map((s, k) => (
            <li key={s.j} className="film__bild" style={{ "--grau": s.grau } as CSSProperties}>
              {s.video
                ? <FilmVideo src={`/img/laufbahn/${s.video}`} poster={`/img/laufbahn/${s.src}`} alt={s.alt} pos={s.pos} />
                // eslint-disable-next-line @next/next/no-img-element
                : <img src={`/img/laufbahn/${s.src}`} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos }} />}
              {s.text && <small className="film__label">{s.text}</small>}
              <div className="film__text"><span>{s.j}</span><h3>{s.t}</h3><p>{s.p}</p></div>
              <b className="film__nr" aria-hidden="true">{k + 1}/{STATIONEN.length}</b>
            </li>
          ))}
        </ol>
        <div className="film__leiste" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}

export function VorherNachher() {
  const [x, setX] = useState(50);
  return (
    <div className="vn" style={{ "--x": `${x}%` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/laufbahn/team-garage.jpg" alt="Felix mit Teammitglied vor den Firmenwagen" loading="lazy" style={{ objectPosition: "50% 62%" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vn__vorher" src="/img/laufbahn/passat.jpg" alt="Der alte Passat für 500 € in der Tiefgarage" loading="lazy" style={{ objectPosition: "50% 62%" }} />
      <span className="vn__l">Damals: Passat für 500 €</span>
      <span className="vn__r">Heute: Sportwagen</span>
      <i className="vn__griff" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></i>
      <input type="range" min={4} max={96} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Damals und heute vergleichen" />
    </div>
  );
}
